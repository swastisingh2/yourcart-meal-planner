/**
 * Auth service: register, login, refresh token handling.
 * Handles password hashing, token creation, and cookie options.
 */
import bcrypt from "bcrypt";
import { prisma } from "../lib/prisma.js";
import { signAccessToken } from "../utils/jwt.js";
import {
  generateRefreshTokenValue,
  getRefreshTokenExpiry,
} from "../utils/refreshToken.js";
import { AppError } from "../middleware/errorHandler.js";
import type { CookieOptions } from "express";
import { config, isProduction } from "../config/index.js";

const SALT_ROUNDS = 12;

export type RegisterInput = { name: string; email: string; password: string };
export type LoginInput = { email: string; password: string };

export type AuthResult = {
  user: { id: string; name: string; email: string };
  accessToken: string;
  refreshToken: string;
  refreshTokenExpiry: Date;
};

/** Cookie options for refresh token: HTTP-only, secure in prod, SameSite strict */
export function getRefreshTokenCookieOptions(expires: Date): CookieOptions {
  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: "strict",
    expires,
    path: "/api/auth",
  };
}

function validateRegister(input: RegisterInput): void {
  if (!input.email?.trim()) throw new AppError("Email is required", 400);
  if (!input.password || input.password.length < 6) throw new AppError("Password must be at least 6 characters", 400);
  if (!input.name?.trim()) throw new AppError("Name is required", 400);
}

function validateLogin(input: LoginInput): void {
  if (!input.email?.trim()) throw new AppError("Email is required", 400);
  if (!input.password) throw new AppError("Password is required", 400);
}

export async function register(input: RegisterInput): Promise<AuthResult> {
  validateRegister(input);
  const existing = await prisma.user.findUnique({ where: { email: input.email.trim().toLowerCase() } });
  if (existing) {
    throw new AppError("Email already registered", 400);
  }

  const hashedPassword = await bcrypt.hash(input.password, SALT_ROUNDS);
  const user = await prisma.user.create({
    data: {
      name: input.name.trim(),
      email: input.email.toLowerCase().trim(),
      password: hashedPassword,
    },
  });

  return createAuthResult(user);
}

export async function login(input: LoginInput): Promise<AuthResult> {
  validateLogin(input);
  const user = await prisma.user.findUnique({
    where: { email: input.email.toLowerCase().trim() },
  });

  if (!user || !user.password) {
    throw new AppError("Invalid email or password", 401);
  }

  const valid = await bcrypt.compare(input.password, user.password);
  if (!valid) {
    throw new AppError("Invalid email or password", 401);
  }

  return createAuthResult(user);
}

export async function refreshAuth(refreshTokenValue: string): Promise<AuthResult | null> {
  const tokenRecord = await prisma.refreshToken.findUnique({
    where: { token: refreshTokenValue },
    include: { user: true },
  });

  if (!tokenRecord || tokenRecord.expiresAt < new Date()) {
    return null;
  }

  await prisma.refreshToken.delete({ where: { id: tokenRecord.id } });
  return createAuthResult(tokenRecord.user);
}

export async function logout(refreshTokenValue: string | undefined): Promise<void> {
  if (refreshTokenValue) {
    await prisma.refreshToken.deleteMany({ where: { token: refreshTokenValue } });
  }
}

async function createAuthResult(user: {
  id: string;
  name: string;
  email: string;
}): Promise<AuthResult> {
  const accessToken = signAccessToken({ sub: user.id, email: user.email });
  const refreshToken = generateRefreshTokenValue();
  const refreshTokenExpiry = getRefreshTokenExpiry();

  await prisma.refreshToken.create({
    data: {
      token: refreshToken,
      userId: user.id,
      expiresAt: refreshTokenExpiry,
    },
  });

  return {
    user: { id: user.id, name: user.name, email: user.email },
    accessToken,
    refreshToken,
    refreshTokenExpiry,
  };
}

/** Find or create user from Google profile; return auth result */
export async function findOrCreateGoogleUser(profile: {
  id: string;
  displayName?: string;
  emails?: Array<{ value: string }>;
}): Promise<AuthResult> {
  const email = profile.emails?.[0]?.value;
  if (!email) {
    throw new AppError("Google profile missing email", 400);
  }

  let user = await prisma.user.findFirst({
    where: { OR: [{ googleId: profile.id }, { email: email.toLowerCase() }] },
  });

  if (!user) {
    user = await prisma.user.create({
      data: {
        name: profile.displayName?.trim() || email.split("@")[0],
        email: email.toLowerCase(),
        googleId: profile.id,
      },
    });
  } else if (!user.googleId) {
    user = await prisma.user.update({
      where: { id: user.id },
      data: { googleId: profile.id },
    });
  }

  return createAuthResult(user);
}
