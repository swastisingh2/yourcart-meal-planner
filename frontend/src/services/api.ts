/**
 * Axios instance for backend API.
 * baseURL: backend; withCredentials so refresh token cookie is sent.
 */
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:5001/api";

export const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

/** Set access token for authenticated requests (called by AuthContext). */
export function setAccessToken(token: string | null): void {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
}

/** Recipe DTO from backend (Prisma) */
export type RecipeDto = {
  id: string;
  title: string;
  imageUrl: string | null;
  cuisine: string | null;
  prepTimeMins: number | null;
  servings: number | null;
  calories: number | null;
  tags: string[];
  ingredients: string[];
  instructions: string[];
};

export const recipeApi = {
  list: () => api.get<{ recipes: RecipeDto[] }>("/recipes"),
  get: (id: string) => api.get<{ recipe: RecipeDto }>(`/recipes/${id}`),
};

export type PantryItemDto = {
  id: string;
  userId: string;
  name: string;
  quantity: string | null;
  createdAt: string;
};

export type PantryCheckResponse = {
  available: string[];
  missing: string[];
  toBuy: string[];
  totalIngredients: number;
  pantryMatches: number;
  message?: string;
};

export const pantryApi = {
  add: (body: { name: string; quantity?: string }) =>
    api.post<{ item: PantryItemDto }>("/pantry/add", body),
  list: () => api.get<{ items: PantryItemDto[] }>("/pantry"),
  remove: (id: string) => api.delete(`/pantry/${id}`),
};

export const recipeCheckApi = {
  checkPantry: (recipeId: string) =>
    api.post<PantryCheckResponse>("/recipes/check-pantry", { recipeId }),
};

export const authApi = {
  register: (data: { name: string; email: string; password: string }) =>
    api.post<{ user: { id: string; name: string; email: string }; accessToken: string; expiresIn: number }>(
      "/auth/register",
      data
    ),
  login: (data: { email: string; password: string }) =>
    api.post<{ user: { id: string; name: string; email: string }; accessToken: string; expiresIn: number }>(
      "/auth/login",
      data
    ),
  logout: () => api.post("/auth/logout"),
  refresh: () =>
    api.post<{ user: { id: string; name: string; email: string }; accessToken: string; expiresIn: number }>(
      "/auth/refresh"
    ),
  me: () => api.get<{ user: { id: string; name: string; email: string } }>("/auth/me"),
};

/** URL for Google OAuth (redirect). */
const AUTH_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:5001/api";
export const GOOGLE_AUTH_URL = `${AUTH_BASE.replace(/\/api\/?$/, "")}/api/auth/google`;
