import { Router } from "express";
import * as pantryController from "../controllers/pantryController.js";
import { authMiddleware, requireAuth } from "../middleware/authMiddleware.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.post("/add", authMiddleware, requireAuth, asyncHandler(pantryController.addPantryItem));
router.get("/", authMiddleware, requireAuth, asyncHandler(pantryController.listPantryItems));
router.delete("/:id", authMiddleware, requireAuth, asyncHandler(pantryController.deletePantryItem));

export default router;
