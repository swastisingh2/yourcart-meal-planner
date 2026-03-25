/**
 * Public recipe endpoints (read-only) for the meal planner UI + pantry check (authenticated).
 */
import type { Request, Response } from "express";
import { prisma } from "../lib/prisma.js";
import { AppError } from "../middleware/errorHandler.js";
import { compareRecipeToPantry } from "../services/pantryMatchService.js";

export async function listRecipes(_req: Request, res: Response): Promise<void> {
  const recipes = await prisma.recipe.findMany({
    orderBy: { createdAt: "desc" },
  });
  res.json({ recipes });
}

export async function getRecipe(req: Request, res: Response): Promise<void> {
  const { id } = req.params;
  const recipe = await prisma.recipe.findUnique({ where: { id } });
  if (!recipe) {
    res.status(404).json({ error: "Recipe not found" });
    return;
  }
  res.json({ recipe });
}

/**
 * POST /api/recipes/check-pantry
 * Body: { recipeId: string }
 */
export async function checkPantry(req: Request, res: Response): Promise<void> {
  const userId = req.userId!;
  const recipeId = (req.body as { recipeId?: string })?.recipeId;
  if (!recipeId || typeof recipeId !== "string") {
    throw new AppError("recipeId is required", 400);
  }

  const [recipe, pantryItems] = await Promise.all([
    prisma.recipe.findUnique({ where: { id: recipeId } }),
    prisma.pantryItem.findMany({ where: { userId }, orderBy: { createdAt: "desc" } }),
  ]);

  if (!recipe) {
    throw new AppError("Recipe not found", 404);
  }

  const ingredients = recipe.ingredients ?? [];
  if (ingredients.length === 0) {
    res.json({
      available: [] as string[],
      missing: [] as string[],
      toBuy: [] as string[],
      totalIngredients: 0,
      pantryMatches: 0,
      message: "This recipe has no ingredients listed.",
    });
    return;
  }

  if (pantryItems.length === 0) {
    const result = compareRecipeToPantry(ingredients, []);
    res.json({
      ...result,
      message: "Your pantry is empty. Add items on the Pantry page to compare.",
    });
    return;
  }

  const result = compareRecipeToPantry(ingredients, pantryItems);
  res.json(result);
}
