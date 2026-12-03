"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  ensureAdmin,
  getSession,
  login as authLogin,
  logout as authLogout,
  register as authRegister,
  type AuthResult,
  type SessionUser,
} from "@/lib/auth";

type AuthContextValue = {
  user: SessionUser | null;
  loading: boolean;
  refresh: () => void;
  logout: () => void;
  login: (emailOrUsername: string, password: string) => AuthResult;
  register: (payload: {
    name: string;
    email: string;
    password: string;
  }) => AuthResult;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(() => {
    setUser(getSession());
  }, []);

  useEffect(() => {
    ensureAdmin();
    refresh();
    setLoading(false);
  }, [refresh]);

  const login = useCallback(
    (emailOrUsername: string, password: string) => {
      const result = authLogin(emailOrUsername, password);
      if (result.ok) setUser(result.user);
      return result;
    },
    [],
  );

  const register = useCallback(
    (payload: { name: string; email: string; password: string }) => {
      const result = authRegister(payload);
      if (result.ok) setUser(result.user);
      return result;
    },
    [],
  );

  const logout = useCallback(() => {
    authLogout();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, loading, refresh, logout, login, register }),
    [user, loading, refresh, logout, login, register],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}