/**
 * Derives stable cuisine + diet signals from scraped/API recipe data so UI filters match real content.
 */
import type { RecipeDto } from "@/services/api";

export const UI_CUISINES = ["All", "Italian", "Asian", "American", "Mediterranean", "Fusion", "Other"] as const;
export type UiCuisine = (typeof UI_CUISINES)[number];

const MEAT_FISH =
  /\b(chicken|beef|pork|lamb|turkey|bacon|sausage|ham|salmon|tuna|cod|fish|shrimp|prawn|crab|lobster|scallop|steak|ribs|ground beef|ground turkey|ground pork|anchov|sardine|duck|veal|chorizo|pepperoni|prosciutto|meatball)\b/i;

const DAIRY_EGG =
  /\b(milk|cream|cheese|butter|yogurt|egg|eggs|honey|parmesan|mozzarella|ricotta|cheddar|mayonnaise)\b/i;

/** Lowercase blob: title, cuisine, tags, ingredients (main signal for filters). */
export function recipeTextBlob(d: {
  title: string;
  cuisine: string;
  tags: string[];
  ingredients: string[];
}): string {
  const parts = [
    d.title,
    d.cuisine,
    ...d.tags,
    ...d.ingredients,
  ].filter(Boolean);
  return parts.join(" \n ").toLowerCase();
}

type CuisineKey = Exclude<UiCuisine, "All">;

/** Keyword scores — highest wins; ties broken by order in CUISINE_ORDER. */
const CUISINE_ORDER: CuisineKey[] = [
  "Italian",
  "Asian",
  "Mediterranean",
  "American",
  "Fusion",
  "Other",
];

const CUISINE_PATTERNS: Record<Exclude<CuisineKey, "Other">, RegExp[]> = {
  Italian: [
    /\b(italian|italy|pasta|risotto|gnocchi|ravioli|lasagna|marinara|pesto|parmesan|tiramisu|sicilian|neapolitan|carbonara|bolognese)\b/i,
  ],
  Asian: [
    /\b(asian|chinese|japanese|korean|thai|vietnamese|indian|filipino|teriyaki|stir[- ]?fry|curry|sushi|ramen|pho|pad thai|szechuan|sesame oil|soy sauce|miso|gochujang|tikka|masala|naan|wok)\b/i,
  ],
  Mediterranean: [
    /\b(mediterranean|greek|middle eastern|lebanese|turkish|israeli|moroccan|falafel|hummus|tahini|tzatziki|mezze|shawarma|couscous|tagine|olive oil)\b/i,
  ],
  American: [
    /\b(american|southern|bbq|barbecue|casserole|mac and cheese|pot pie|meatloaf|buffalo|tex[- ]?mex|diner|thanksgiving)\b/i,
  ],
  Fusion: [/\b(fusion|modern|contemporary|cross[- ]cultural)\b/i],
};

export function inferUiCuisine(blob: string): Exclude<UiCuisine, "All"> {
  const scores: Partial<Record<Exclude<CuisineKey, "Other">, number>> = {};
  for (const key of Object.keys(CUISINE_PATTERNS) as (keyof typeof CUISINE_PATTERNS)[]) {
    const patterns = CUISINE_PATTERNS[key];
    let s = 0;
    for (const re of patterns) {
      if (re.test(blob)) s += 3;
    }
    scores[key] = s;
  }

  let best: CuisineKey = "Other";
  let bestScore = 0;
  for (const k of CUISINE_ORDER) {
    if (k === "Other") continue;
    const sc = scores[k] ?? 0;
    if (sc > bestScore) {
      bestScore = sc;
      best = k;
    }
  }
  if (bestScore === 0) return "Other";
  return best;
}

export function matchesUiCuisine(inferred: Exclude<UiCuisine, "All">, selected: UiCuisine): boolean {
  if (selected === "All") return true;
  return inferred === selected;
}

export type DietFilterValue =
  | "all"
  | "Vegetarian"
  | "Vegan"
  | "High Protein"
  | "Quick"
  | "Budget"
  | "Gluten-Free"
  | "Breakfast";

export function matchesDietFilter(
  blob: string,
  prepTimeMins: number | null,
  filter: DietFilterValue
): boolean {
  if (filter === "all") return true;

  switch (filter) {
    case "Vegetarian": {
      if (/\b(vegetarian|meatless|meat[- ]free)\b/i.test(blob)) return true;
      if (/\bvegan\b/i.test(blob)) return true;
      if (MEAT_FISH.test(blob)) return false;
      return true;
    }
    case "Vegan": {
      if (/\bvegan\b/i.test(blob)) return true;
      if (MEAT_FISH.test(blob)) return false;
      if (DAIRY_EGG.test(blob)) return false;
      return true;
    }
    case "High Protein": {
      return (
        /\b(high protein|protein[- ]packed)\b/i.test(blob) ||
        /\b(chicken|beef|pork|turkey|lamb|salmon|tuna|fish|shrimp|egg|tofu|tempeh|lentil|chickpea|black bean|quinoa|greek yogurt|cottage cheese|steak)\b/i.test(
          blob
        )
      );
    }
    case "Quick": {
      if (prepTimeMins != null && prepTimeMins <= 40) return true;
      return /\b(quick|easy|fast|under 30|30 minute|15 minute|20 minute|weeknight)\b/i.test(blob);
    }
    case "Budget": {
      return /\b(budget|cheap|affordable|inexpensive|frugal|pantry)\b/i.test(blob);
    }
    case "Gluten-Free": {
      return (
        /\b(gluten[- ]free|glutenfree|celiac|no gluten|gf)\b/i.test(blob) ||
        /\b(almond flour|coconut flour|rice flour|corn tortilla)\b/i.test(blob)
      );
    }
    case "Breakfast": {
      return /\b(breakfast|brunch|pancake|waffle|oatmeal|granola|muffin|frittata|hash|eggs benedict)\b/i.test(
        blob
      );
    }
    default:
      return blob.includes(String(filter).toLowerCase());
  }
}

/** Map API DTO → fields used for filtering + card display. */
export function buildFilterContext(dto: RecipeDto): {
  blob: string;
  prepTimeMins: number | null;
  uiCuisine: Exclude<UiCuisine, "All">;
  displayCuisine: string;
} {
  const ingredients = dto.ingredients ?? [];
  const tags = dto.tags?.length ? dto.tags : [];
  const cuisineRaw = dto.cuisine?.trim() || "";
  const blob = recipeTextBlob({
    title: dto.title,
    cuisine: cuisineRaw,
    tags,
    ingredients,
  });
  const uiCuisine = inferUiCuisine(blob);
  const displayCuisine =
    cuisineRaw && cuisineRaw !== "—" ? cuisineRaw : uiCuisine === "Other" ? "Various" : uiCuisine;

  return {
    blob,
    prepTimeMins: dto.prepTimeMins ?? null,
    uiCuisine,
    displayCuisine,
  };
}
