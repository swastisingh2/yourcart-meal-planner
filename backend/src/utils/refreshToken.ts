/**
 * Refresh token generation and validation.
 * Tokens are stored in DB and sent to client via HTTP-only cookie.
 */
import crypto from "node:crypto";

export function generateRefreshTokenValue(): string {
  return crypto.randomBytes(40).toString("hex");
}

/** Refresh token valid for 7 days */
export const REFRESH_TOKEN_EXPIRY_MS = 7 * 24 * 60 * 60 * 1000;

export function getRefreshTokenExpiry(): Date {
  return new Date(Date.now() + REFRESH_TOKEN_EXPIRY_MS);
}
