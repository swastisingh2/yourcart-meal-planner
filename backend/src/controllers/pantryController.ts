/**
 * Authenticated CRUD for user pantry items.
 */
import type { Request, Response } from "express";
import { prisma } from "../lib/prisma.js";
import { AppError } from "../middleware/errorHandler.js";

export async function addPantryItem(req: Request, res: Response): Promise<void> {
  const userId = req.userId;
  if (!userId) throw new AppError("Authentication required", 401);

  const body = req.body as { name?: string; quantity?: string };
  const name = typeof body.name === "string" ? body.name.trim() : "";
  if (!name) {
    throw new AppError("name is required", 400);
  }

  const quantity = typeof body.quantity === "string" ? body.quantity.trim() : undefined;

  const item = await prisma.pantryItem.create({
    data: {
      userId,
      name,
      quantity: quantity || null,
    },
  });

  res.status(201).json({ item });
}

export async function listPantryItems(req: Request, res: Response): Promise<void> {
  const userId = req.userId;
  if (!userId) throw new AppError("Authentication required", 401);

  const items = await prisma.pantryItem.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });

  res.json({ items });
}

export async function deletePantryItem(req: Request, res: Response): Promise<void> {
  const userId = req.userId;
  if (!userId) throw new AppError("Authentication required", 401);

  const { id } = req.params;
  if (!id) {
    throw new AppError("id is required", 400);
  }

  const result = await prisma.pantryItem.deleteMany({
    where: { id, userId },
  });

  if (result.count === 0) {
    throw new AppError("Pantry item not found", 404);
  }

  res.status(204).send();
}
