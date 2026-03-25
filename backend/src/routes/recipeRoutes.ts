import { Router } from "express";
import * as recipeController from "../controllers/recipeController.js";
import { authMiddleware, requireAuth } from "../middleware/authMiddleware.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.get("/", asyncHandler(recipeController.listRecipes));
router.post(
  "/check-pantry",
  authMiddleware,
  requireAuth,
  asyncHandler(recipeController.checkPantry)
);
router.get("/:id", asyncHandler(recipeController.getRecipe));

export default router;
