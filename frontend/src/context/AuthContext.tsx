/**
 * Auth context: access token in memory, refresh token via HTTP-only cookie.
 * Provides login(), logout(), register(), and fetches current user on load/refresh.
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { authApi, setAccessToken, GOOGLE_AUTH_URL } from "@/services/api";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
};

type AuthContextValue = {
  user: AuthUser | null;
  isLoaded: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  loginWithGoogle: () => void;
  setUserFromOAuth: (user: AuthUser, accessToken: string) => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const tokenRef = useRef<string | null>(null);

  const refreshAuth = useCallback(async () => {
    try {
      const { data } = await authApi.refresh();
      tokenRef.current = data.accessToken;
      setAccessToken(data.accessToken);
      setUser(data.user);
    } catch {
      tokenRef.current = null;
      setAccessToken(null);
      setUser(null);
    }
  }, []);

  // On mount: try refresh (cookie sent automatically). Sets user + token if valid.
  useEffect(() => {
    let cancelled = false;
    refreshAuth().finally(() => {
      if (!cancelled) setIsLoaded(true);
    });
    return () => {
      cancelled = true;
    };
  }, [refreshAuth]);

  const login = useCallback(
    async (email: string, password: string) => {
      const { data } = await authApi.login({ email, password });
      tokenRef.current = data.accessToken;
      setAccessToken(data.accessToken);
      setUser(data.user);
    },
    []
  );

  const register = useCallback(
    async (name: string, email: string, password: string) => {
      const { data } = await authApi.register({ name, email, password });
      tokenRef.current = data.accessToken;
      setAccessToken(data.accessToken);
      setUser(data.user);
    },
    []
  );

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } finally {
      tokenRef.current = null;
      setAccessToken(null);
      setUser(null);
    }
  }, []);

  const loginWithGoogle = useCallback(() => {
    window.location.href = GOOGLE_AUTH_URL;
  }, []);

  const setUserFromOAuth = useCallback((user: AuthUser, accessToken: string) => {
    tokenRef.current = accessToken;
    setAccessToken(accessToken);
    setUser(user);
  }, []);

  const value: AuthContextValue = {
    user,
    isLoaded,
    login,
    register,
    logout,
    loginWithGoogle,
    setUserFromOAuth,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
