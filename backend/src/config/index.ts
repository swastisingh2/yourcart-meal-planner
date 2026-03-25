/**
 * Application configuration loaded from environment variables.
 * Validates required env vars at startup.
 */
import dotenv from "dotenv";

dotenv.config();

const required = ["DATABASE_URL", "JWT_SECRET"] as const;
const optional = {
  PORT: "5001",
  NODE_ENV: "development",
  FRONTEND_URL: "http://localhost:5173",
  BACKEND_URL: "http://localhost:5001",
  GOOGLE_CLIENT_ID: "",
  GOOGLE_CLIENT_SECRET: "",
} as const;

for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

export const config = {
  port: parseInt(process.env.PORT ?? optional.PORT, 10),
  nodeEnv: process.env.NODE_ENV ?? optional.NODE_ENV,
  databaseUrl: process.env.DATABASE_URL!,
  jwtSecret: process.env.JWT_SECRET!,
  frontendUrl: process.env.FRONTEND_URL ?? optional.FRONTEND_URL,
  backendUrl: process.env.BACKEND_URL ?? optional.BACKEND_URL,
  google: {
    clientId: process.env.GOOGLE_CLIENT_ID ?? optional.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? optional.GOOGLE_CLIENT_SECRET,
  },
} as const;

export const isProduction = config.nodeEnv === "production";
