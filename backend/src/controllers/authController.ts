/**
 * Auth controller: register, login, logout, refresh, me.
 * Sets refresh token cookie and returns access token + user.
 */
import type { Request, Response } from "express";
import * as authService from "../services/authService.js";

const REFRESH_TOKEN_COOKIE = "refreshToken";

export async function register(req: Request, res: Response): Promise<void> {
  const result = await authService.register(req.body);
  const cookieOptions = authService.getRefreshTokenCookieOptions(result.refreshTokenExpiry);
  res.cookie(REFRESH_TOKEN_COOKIE, result.refreshToken, cookieOptions);
  res.status(201).json({
    user: result.user,
    accessToken: result.accessToken,
    expiresIn: 900, // 15 min in seconds
  });
}

export async function login(req: Request, res: Response): Promise<void> {
  const result = await authService.login(req.body);
  const cookieOptions = authService.getRefreshTokenCookieOptions(result.refreshTokenExpiry);
  res.cookie(REFRESH_TOKEN_COOKIE, result.refreshToken, cookieOptions);
  res.json({
    user: result.user,
    accessToken: result.accessToken,
    expiresIn: 900,
  });
}

export async function logout(req: Request, res: Response): Promise<void> {
  const token = req.cookies?.[REFRESH_TOKEN_COOKIE];
  await authService.logout(token);
  res.clearCookie(REFRESH_TOKEN_COOKIE, { path: "/api/auth" });
  res.status(204).send();
}

export async function refresh(req: Request, res: Response): Promise<void> {
  const token = req.cookies?.[REFRESH_TOKEN_COOKIE];
  const result = await authService.refreshAuth(token);

  if (!result) {
    res.clearCookie(REFRESH_TOKEN_COOKIE, { path: "/api/auth" });
    res.status(401).json({ error: "Invalid or expired refresh token" });
    return;
  }

  const cookieOptions = authService.getRefreshTokenCookieOptions(result.refreshTokenExpiry);
  res.cookie(REFRESH_TOKEN_COOKIE, result.refreshToken, cookieOptions);
  res.json({
    user: result.user,
    accessToken: result.accessToken,
    expiresIn: 900,
  });
}

export async function me(req: Request, res: Response): Promise<void> {
  if (!req.user) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }
  res.json({ user: req.user });
}
