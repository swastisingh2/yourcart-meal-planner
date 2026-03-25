/**
 * Auth routes: register, login, logout, refresh, me, Google OAuth.
 */
import { Router } from "express";
import passport from "passport";
import * as authController from "../controllers/authController.js";
import * as authService from "../services/authService.js";
import { authMiddleware, requireAuth } from "../middleware/authMiddleware.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { config } from "../config/index.js";

const router = Router();

// Email/password
router.post("/register", asyncHandler(authController.register));
router.post("/login", asyncHandler(authController.login));
router.post("/logout", asyncHandler(authController.logout));
router.post("/refresh", asyncHandler(authController.refresh));

// Current user (requires JWT)
router.get("/me", authMiddleware, requireAuth, asyncHandler(authController.me));

// Google OAuth: redirect to Google
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"], session: false })
);

// Google OAuth callback: create/find user, set cookie, redirect to frontend with token in URL fragment
router.get(
  "/google/callback",
  passport.authenticate("google", { session: false }),
  async (req, res) => {
    const profile = req.user as { id: string; displayName?: string; emails?: Array<{ value: string }> } | undefined;
    if (!profile) {
      res.redirect(`${config.frontendUrl}/login?error=google`);
      return;
    }
    try {
      const result = await authService.findOrCreateGoogleUser(profile);
      const cookieOptions = authService.getRefreshTokenCookieOptions(result.refreshTokenExpiry);
      res.cookie("refreshToken", result.refreshToken, cookieOptions);
      res.redirect(
        `${config.frontendUrl}/login?accessToken=${encodeURIComponent(result.accessToken)}&user=${encodeURIComponent(JSON.stringify(result.user))}`
      );
    } catch {
      res.redirect(`${config.frontendUrl}/login?error=google`);
    }
  }
);

export default router;
