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

/** Auth API */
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
