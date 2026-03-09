import { createContext, useCallback, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "yourcart-auth-user";

export type AuthUser = {
  email: string;
  firstName: string;
};

type AuthContextValue = {
  user: AuthUser | null;
  isLoaded: boolean;
  signIn: (email: string, _password: string) => void;
  signUp: (email: string, _password: string, firstName: string) => void;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function loadUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

function saveUser(user: AuthUser | null) {
  if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  else localStorage.removeItem(STORAGE_KEY);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setUser(loadUser());
    setIsLoaded(true);
  }, []);

  const signIn = useCallback((email: string, _password: string) => {
    const firstName = email.split("@")[0];
    const normalized = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();
    const next = { email, firstName: normalized };
    setUser(next);
    saveUser(next);
  }, []);

  const signUp = useCallback((email: string, _password: string, firstName: string) => {
    const name = firstName.trim() || email.split("@")[0];
    const next = { email, firstName: name.charAt(0).toUpperCase() + name.slice(1).toLowerCase() };
    setUser(next);
    saveUser(next);
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
    saveUser(null);
  }, []);

  const value: AuthContextValue = { user, isLoaded, signIn, signUp, signOut };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    return {
      user: null,
      isLoaded: true,
      signIn: () => {},
      signUp: () => {},
      signOut: () => {},
    };
  }
  return ctx;
}
