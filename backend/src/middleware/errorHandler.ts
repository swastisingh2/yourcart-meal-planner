/**
 * Global error handler middleware.
 * Logs errors and returns consistent JSON error responses.
 */
import type { Request, Response, NextFunction } from "express";
import { config } from "../config/index.js";

export class AppError extends Error {
  constructor(
    message: string,
    public statusCode: number = 500
  ) {
    super(message);
    this.name = "AppError";
  }
}

export function errorHandler(
  err: Error | AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const statusCode = err instanceof AppError ? err.statusCode : 500;
  const message = err instanceof AppError ? err.message : "Internal server error";

  if (config.nodeEnv === "development") {
    console.error(err);
  }

  res.status(statusCode).json({
    error: message,
    ...(config.nodeEnv === "development" && { stack: err.stack }),
  });
}
