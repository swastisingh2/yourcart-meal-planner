/**
 * Auth middleware: reads JWT from Authorization header, verifies it, attaches user to request.
 */
import type { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../utils/jwt.js";
import { prisma } from "../lib/prisma.js";

export async function authMiddleware(
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;

    if (!token) {
      next();
      return;
    }

    const payload = verifyAccessToken(token);
    const user = await prisma.user.findUnique({
      where: { id: payload.sub },
      select: { id: true, email: true, name: true },
    });

    if (user) {
      req.userId = user.id;
      req.user = user;
    }
    next();
  } catch {
    next();
  }
}

/** Use when route must have an authenticated user (returns 401 if not). */
export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  if (!req.userId || !req.user) {
    res.status(401).json({ error: "Authentication required" });
    return;
  }
  next();
}
