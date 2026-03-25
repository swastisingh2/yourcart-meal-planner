/**
 * JWT utilities: sign and verify access tokens.
 * Access tokens are short-lived (15 min); refresh tokens are in DB + cookie.
 */
import jwt from "jsonwebtoken";
import { config } from "../config/index.js";

const ACCESS_TOKEN_EXPIRY = "15m";

export type AccessTokenPayload = {
  sub: string; // userId
  email: string;
};

export function signAccessToken(payload: AccessTokenPayload): string {
  return jwt.sign(payload, config.jwtSecret, { expiresIn: ACCESS_TOKEN_EXPIRY });
}

export function verifyAccessToken(token: string): AccessTokenPayload {
  const decoded = jwt.verify(token, config.jwtSecret) as AccessTokenPayload;
  return decoded;
}
