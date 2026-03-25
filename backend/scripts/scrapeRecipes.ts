import "chromedriver";
import { Builder, By, until, type WebDriver } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome";
import { PrismaClient } from "@prisma/client";

type ScrapedRecipe = {
  title: string;
  imageUrl?: string;
  cuisine?: string;
  prepTimeMins?: number;
  servings?: number;
  calories?: number;
  tags: string[];
  ingredients: string[];
  instructions: string[];
};

const prisma = new PrismaClient();

const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123.0.0.0 Safari/537.36";

const BASE_LISTING_URL = "https://www.allrecipes.com/recipes/?page=";
const PAGES = parseInt(process.env.SCRAPE_PAGES ?? "20", 10);
const PER_RECIPE_DELAY_MS = parseInt(process.env.SCRAPE_DELAY_MS ?? "2000", 10);
const MAX_RECIPES = process.env.SCRAPE_MAX ? parseInt(process.env.SCRAPE_MAX, 10) : undefined;
const CATEGORY_FALLBACK_PAGES = parseInt(process.env.SCRAPE_CATEGORY_FALLBACK_PAGES ?? "3", 10);

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

async function buildDriver(): Promise<WebDriver> {
  const options = new chrome.Options()
    .addArguments(
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--disable-dev-shm-usage",
      "--window-size=1365,900",
      `--user-agent=${USER_AGENT}`,
      "--disable-blink-features=AutomationControlled"
    )
    .excludeSwitches("enable-automation");

  const driver = await new Builder().forBrowser("chrome").setChromeOptions(options).build();
  // Prevent hangs on slow/blocked pages.
  await driver.manage().setTimeouts({ pageLoad: 30000, script: 30000, implicit: 0 });
  return driver;
}

async function waitVisible(driver: WebDriver, selector: string, timeoutMs = 10000) {
  const el = await driver.wait(until.elementLocated(By.css(selector)), timeoutMs);
  await driver.wait(until.elementIsVisible(el), timeoutMs);
  return el;
}

async function dismissCookieConsent(driver: WebDriver): Promise<void> {
  // AllRecipes commonly uses OneTrust cookie banner.
  const candidates = [
    "#onetrust-accept-btn-handler",
    "button#onetrust-accept-btn-handler",
    "button[aria-label='Accept Cookies']",
    "button[aria-label='Accept All']",
    "button:has(span):not([disabled])",
  ];
  for (const selector of candidates) {
    try {
      const btn = await driver.wait(until.elementLocated(By.css(selector)), 1500);
      const text = (await btn.getText()).trim().toLowerCase();
      if (selector.includes("onetrust") || text.includes("accept")) {
        await btn.click();
        await sleep(500);
        return;
      }
    } catch {
      // ignore
    }
  }
}

async function safeText(el: { getText: () => Promise<string> }): Promise<string> {
  try {
    return (await el.getText()).trim();
  } catch {
    return "";
  }
}

async function collectListTexts(
  driver: WebDriver,
  selectors: string[],
  timeoutMs = 8000
): Promise<string[]> {
  for (const selector of selectors) {
    try {
      await driver.wait(until.elementLocated(By.css(selector)), timeoutMs);
      const els = await driver.findElements(By.css(selector));
      const texts = uniqNonEmpty(await Promise.all(els.map((e) => safeText(e))));
      if (texts.length) return texts;
    } catch {
      // try next selector
    }
  }
  return [];
}

function uniqNonEmpty(items: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of items) {
    const v = raw.trim().replace(/\s+/g, " ");
    if (!v) continue;
    const key = v.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(v);
  }
  return out;
}

function parseFirstInt(input: string | undefined): number | undefined {
  if (!input) return undefined;
  const m = input.replace(/,/g, "").match(/(\d+)/);
  if (!m) return undefined;
  const n = parseInt(m[1], 10);
  return Number.isFinite(n) ? n : undefined;
}

async function extractRecipeLinksFromCurrentPage(driver: WebDriver): Promise<string[]> {
  const anchors = await driver.findElements(By.css("a[href]"));
  const hrefs: string[] = [];
  for (const a of anchors) {
    try {
      const href = await a.getAttribute("href");
      if (!href) continue;
      const clean = href.split("#")[0].split("?")[0];
      if (!clean.includes("/recipe/")) continue;
      if (clean.includes("/recipes/")) continue;
      hrefs.push(clean);
    } catch {
      // ignore per-link failures
    }
  }
  return Array.from(new Set(hrefs));
}

async function getRecipeLinksFromListing(driver: WebDriver, page: number): Promise<string[]> {
  const url = `${BASE_LISTING_URL}${page}`;
  console.log(`Scraping page ${page}...`);
  await driver.get(url);

  // Page is dynamic; wait for body first, then for recipe links to appear.
  await driver.wait(until.elementLocated(By.css("body")), 10000);
  await dismissCookieConsent(driver);
  // Best-effort: wait for DOM ready
  try {
    await driver.wait(async () => {
      const state = (await driver.executeScript("return document.readyState")) as string;
      return state === "complete" || state === "interactive";
    }, 15000);
  } catch {
    // ignore
  }

  // Lazy loading: scroll a bit to trigger cards.
  for (let i = 0; i < 3; i++) {
    try {
      await driver.executeScript("window.scrollTo(0, document.body.scrollHeight)");
    } catch {
      // ignore
    }
    await sleep(750);
  }
  await dismissCookieConsent(driver);

  const anchors = await driver.findElements(By.css("a[href]"));
  console.log(`Found ${anchors.length} candidate links (all anchors)`);

  let unique = await extractRecipeLinksFromCurrentPage(driver);
  if (unique.length === 0) {
    try {
      const title = await driver.getTitle();
      const current = await driver.getCurrentUrl();
      const pageSource = await driver.getPageSource();
      // Provide a small sample of hrefs for debugging.
      const sample: string[] = [];
      for (const a of anchors.slice(0, 60)) {
        const h = await a.getAttribute("href");
        if (h) sample.push(h);
        if (sample.length >= 10) break;
      }
      console.log(
        `WARNING: No recipe links detected on this page (title="${title}", url="${current}", has'/recipe/'=${pageSource.includes("/recipe/")}). Sample hrefs: ${sample.join(
          " | "
        )}`
      );
    } catch {
      console.log("WARNING: No recipe links detected on this page");
    }

    // Fallback: sometimes /recipes/ is category navigation only. Follow a few category pages and extract /recipe/ links there.
    const categoryLinks: string[] = [];
    for (const a of anchors) {
      try {
        const href = await a.getAttribute("href");
        if (!href) continue;
        const clean = href.split("#")[0].split("?")[0];
        if (!clean.includes("/recipes/")) continue;
        if (clean.endsWith("/recipes")) continue;
        if (clean.endsWith("/recipes/")) continue;
        if (clean.includes("/recipe/")) continue;
        if (!clean.startsWith("https://www.allrecipes.com/recipes/")) continue;
        categoryLinks.push(clean);
      } catch {
        // ignore
      }
    }
    const uniqueCategories = Array.from(new Set(categoryLinks)).slice(0, Math.max(0, CATEGORY_FALLBACK_PAGES));
    if (uniqueCategories.length) {
      console.log(`Fallback: visiting ${uniqueCategories.length} category pages to find recipes...`);
      const found: string[] = [];
      for (const cat of uniqueCategories) {
        try {
          await driver.get(cat);
          await driver.wait(until.elementLocated(By.css("body")), 10000);
          await dismissCookieConsent(driver);
          for (let i = 0; i < 2; i++) {
            await driver.executeScript("window.scrollTo(0, document.body.scrollHeight)");
            await sleep(750);
          }
          const catLinks = await extractRecipeLinksFromCurrentPage(driver);
          console.log(`Category found recipes: ${catLinks.length} (${cat})`);
          for (const l of catLinks) found.push(l);
          await sleep(500);
        } catch {
          // ignore category errors
        }
      }
      unique = Array.from(new Set(found));
      console.log(`Fallback unique recipe links: ${unique.length}`);
    }
  }
  console.log(`Unique recipe links: ${unique.length}`);
  return unique;
}

async function scrapeRecipePage(driver: WebDriver, url: string): Promise<ScrapedRecipe | null> {
  try {
    await driver.get(url);
  } catch {
    console.log("Skipping recipe due to load timeout");
    return null;
  }
  await driver.wait(until.elementLocated(By.css("body")), 10000);
  await dismissCookieConsent(driver);

  // Title / ingredients / instructions are critical. Scrape each safely.
  let title = "";
  try {
    const titleEl = await waitVisible(
      driver,
      "h1#article-heading_1, h1.article-heading, h1.mntl-article-title, h1",
      15000
    );
    title = await safeText(titleEl);
  } catch {
    // fall through to required-data check
  }
  const lowerTitle = title.toLowerCase();
  if (lowerTitle.includes("robot") || lowerTitle.includes("unusual traffic") || lowerTitle.includes("access denied")) {
    console.log("Skipping recipe due to possible bot/blocked page");
    return null;
  }

  let ingredients: string[] = [];
  try {
    ingredients = await collectListTexts(driver, [
      ".mntl-structured-ingredients__list-item",
      ".mntl-structured-ingredients__list-item p",
      ".recipe-ingredients__list-item",
      "ul.ingredients-section li",
      "[data-ingredient-name]",
      "[data-ingredient] li",
    ], 6000);
  } catch {
    // fall through to required-data check
  }

  let instructions: string[] = [];
  try {
    instructions = await collectListTexts(driver, [
      "ol.mntl-sc-block-group--OL li",
      ".comp.mntl-sc-block-group--OL li",
      ".recipe__steps-content li",
      ".instructions-section li",
      ".recipe__steps li",
      "ol li",
    ], 6000);
  } catch {
    // fall through to required-data check
  }

  // Image: prefer OG image meta
  let imageUrl: string | undefined;
  const ogImageEls = await driver.findElements(By.css('meta[property="og:image"][content]'));
  if (ogImageEls.length) {
    const content = await ogImageEls[0].getAttribute("content");
    if (content) imageUrl = content;
  }

  // Tags: meta keywords
  let tags: string[] = [];
  const keywordEls = await driver.findElements(By.css('meta[name="keywords"][content]'));
  if (keywordEls.length) {
    const content = (await keywordEls[0].getAttribute("content")) ?? "";
    tags = uniqNonEmpty(
      content
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 20)
    );
  }

  // Cuisine/category: breadcrumb fallback
  let cuisine: string | undefined;
  const crumbEls = await driver.findElements(By.css("nav[aria-label='Breadcrumb'] a, .mntl-breadcrumbs a"));
  if (crumbEls.length) {
    const crumbTexts = uniqNonEmpty(await Promise.all(crumbEls.map((e) => safeText(e))));
    cuisine = crumbTexts[crumbTexts.length - 1];
  }

  // Details: prep time, servings, calories (best-effort)
  let prepTimeMins: number | undefined;
  let servings: number | undefined;
  let calories: number | undefined;
  const detailItems = await driver.findElements(By.css(".mntl-recipe-details__item"));
  for (const item of detailItems) {
    const labelEl = (await item.findElements(By.css(".mntl-recipe-details__label")))[0];
    const valueEl = (await item.findElements(By.css(".mntl-recipe-details__value")))[0];
    const label = labelEl ? (await safeText(labelEl)).toLowerCase() : "";
    const value = valueEl ? await safeText(valueEl) : "";
    if (!label || !value) continue;
    if (label.includes("prep")) prepTimeMins = parseFirstInt(value) ?? prepTimeMins;
    if (label.includes("serv")) servings = parseFirstInt(value) ?? servings;
    if (label.includes("calor")) calories = parseFirstInt(value) ?? calories;
  }

  if (!title || ingredients.length === 0 || instructions.length === 0) {
    console.log("Skipping recipe due to missing required data");
    return null;
  }

  return {
    title,
    imageUrl,
    cuisine,
    prepTimeMins,
    servings,
    calories,
    tags,
    ingredients,
    instructions,
  };
}

async function main() {
  const driver = await buildDriver();
  let totalAdded = 0;
  let visited = 0;

  try {
    const allLinks: string[] = [];
    for (let page = 1; page <= PAGES; page++) {
      const links = await getRecipeLinksFromListing(driver, page);
      for (const link of links) allLinks.push(link);
      await sleep(750);
    }

    const uniqueLinks = Array.from(new Set(allLinks));
    console.log(`Total unique recipe links collected: ${uniqueLinks.length}`);

    for (const link of uniqueLinks) {
      if (MAX_RECIPES && visited >= MAX_RECIPES) break;
      visited++;

      try {
        await sleep(PER_RECIPE_DELAY_MS);
        console.log(`Scraping recipe ${visited}/${uniqueLinks.length}: ${link}`);
        const scraped = await Promise.race([
          scrapeRecipePage(driver, link),
          new Promise<null>((resolve) => setTimeout(() => resolve(null), 45000)),
        ]);
        if (scraped === null) {
          // If this was a timeout or missing required data, continue.
          continue;
        }
        if (!scraped) continue;

        const existing = await prisma.recipe.findFirst({ where: { title: scraped.title } });
        if (existing) {
          console.log(`Skipping duplicate: ${scraped.title}`);
          continue;
        }

        await prisma.recipe.create({
          data: {
            title: scraped.title,
            imageUrl: scraped.imageUrl,
            cuisine: scraped.cuisine,
            prepTimeMins: scraped.prepTimeMins,
            servings: scraped.servings,
            calories: scraped.calories,
            tags: scraped.tags,
            ingredients: scraped.ingredients,
            instructions: scraped.instructions,
          },
        });

        totalAdded++;
        console.log(`Scraped recipe: ${scraped.title}`);
        console.log("Saved to database");
      } catch (err) {
        console.log(`Failed to scrape recipe: ${link}`);
        if (process.env.NODE_ENV === "development") console.error(err);
      }
    }
  } finally {
    await driver.quit();
    await prisma.$disconnect();
  }

  console.log(`Total recipes added: ${totalAdded}`);
}

main().catch(async (e) => {
  console.error(e);
  await prisma.$disconnect();
  process.exit(1);
});

