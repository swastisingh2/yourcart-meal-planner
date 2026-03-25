/**
 * Normalizes ingredient lines and compares them to pantry item names (fuzzy substring / word overlap).
 */

const STOP_WORDS = new Set([
  "a",
  "an",
  "the",
  "of",
  "and",
  "or",
  "to",
  "for",
  "with",
  "optional",
  "fresh",
  "dried",
  "large",
  "medium",
  "small",
  "chopped",
  "diced",
  "minced",
  "sliced",
  "whole",
  "about",
  "approx",
]);

const UNIT_WORDS =
  /\b(cup|cups|tbsp|tsp|tablespoon|teaspoon|tablespoons|teaspoons|oz|lb|lbs|g|kg|gram|grams|ml|l|liter|litre|cloves?|clove|pinch|dash|can|cans|package|pkg|bunch|bunches|sticks?|slices?|pieces?|piece)\b/gi;

/** Strip quantities and units; keep food words. */
export function normalizeIngredientLine(raw: string): string {
  let s = raw.toLowerCase().trim();
  if (!s) return "";
  // Remove parenthetical notes
  s = s.replace(/\([^)]*\)/g, " ");
  // Remove leading fractions and numbers: "1/2", "2", "1 1/2"
  s = s.replace(/^[\d\s./\-]+/g, "");
  s = s.replace(UNIT_WORDS, " ");
  s = s.replace(/[^a-z0-9\s]/g, " ");
  s = s.replace(/\s+/g, " ").trim();
  return s;
}

export function normalizePantryName(raw: string): string {
  return normalizeIngredientLine(raw);
}

function significantWords(s: string): string[] {
  return s
    .split(/\s+/)
    .map((w) => w.trim())
    .filter((w) => w.length >= 3 && !STOP_WORDS.has(w));
}

function wordOverlap(a: string, b: string): number {
  const wa = new Set(significantWords(a));
  const wb = new Set(significantWords(b));
  if (wa.size === 0 || wb.size === 0) return 0;
  let common = 0;
  for (const x of wa) if (wb.has(x)) common++;
  return common / Math.min(wa.size, wb.size);
}

/**
 * Returns true if this pantry line matches the recipe ingredient line.
 */
export function ingredientMatchesPantry(recipeLineNorm: string, pantryNorm: string): boolean {
  if (!recipeLineNorm || !pantryNorm) return false;
  if (recipeLineNorm.includes(pantryNorm) || pantryNorm.includes(recipeLineNorm)) return true;
  if (wordOverlap(recipeLineNorm, pantryNorm) >= 0.5) return true;
  // Single strong token: "garlic" in "garlic cloves"
  const pw = significantWords(pantryNorm);
  if (pw.length === 1 && recipeLineNorm.includes(pw[0])) return true;
  const rw = significantWords(recipeLineNorm);
  if (rw.length === 1 && pantryNorm.includes(rw[0])) return true;
  return false;
}

export type PantryMatchResult = {
  available: string[];
  missing: string[];
  toBuy: string[];
  totalIngredients: number;
  pantryMatches: number;
};

/**
 * `recipeIngredients` and `pantryItems` are raw strings from DB.
 * Returns display strings from original recipe lines for available/missing.
 */
export function compareRecipeToPantry(
  recipeIngredients: string[],
  pantryItems: { name: string }[]
): PantryMatchResult {
  const trimmedRecipe = recipeIngredients.map((s) => s.trim()).filter(Boolean);
  if (trimmedRecipe.length === 0) {
    return {
      available: [],
      missing: [],
      toBuy: [],
      totalIngredients: 0,
      pantryMatches: 0,
    };
  }

  const pantryNorms = pantryItems.map((p) => ({
    raw: p.name.trim(),
    norm: normalizePantryName(p.name),
  }));

  const available: string[] = [];
  const missing: string[] = [];

  for (const line of trimmedRecipe) {
    const lineNorm = normalizeIngredientLine(line);
    if (!lineNorm) {
      missing.push(line);
      continue;
    }
    const matched = pantryNorms.some((p) => p.norm && ingredientMatchesPantry(lineNorm, p.norm));
    if (matched) available.push(line);
    else missing.push(line);
  }

  const pantryMatches = available.length;

  return {
    available,
    missing,
    toBuy: [...missing],
    totalIngredients: trimmedRecipe.length,
    pantryMatches,
  };
}
