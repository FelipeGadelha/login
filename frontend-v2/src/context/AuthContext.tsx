"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { api, UserData } from "@/lib/api";

interface AuthContextType {
  user: UserData | null;
  token: string | null;
  loading: boolean;
  login: (token: string, user: UserData) => void;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const PUBLIC_ROUTES = ["/login", "/register", "/forgot-password", "/auth/callback"];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserData | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const savedToken = localStorage.getItem("auth_token");
    if (savedToken) {
      setToken(savedToken);
      fetchUserData(savedToken);
    } else {
      setLoading(false);
      checkRouteProtection(null);
    }
  }, []);

  useEffect(() => {
    if (!loading) {
      checkRouteProtection(token);
    }
  }, [pathname, loading, token]);

  const fetchUserData = async (authToken: string) => {
    try {
      const userData = await api.getMe(authToken);
      setUser(userData);
    } catch (error) {
      console.error("Failed to fetch user data:", error);
      logout();
    } finally {
      setLoading(false);
    }
  };

  const checkRouteProtection = (authToken: string | null) => {
    const isPublicRoute = PUBLIC_ROUTES.includes(pathname);
    if (!authToken && !isPublicRoute) {
      router.push("/login");
    } else if (authToken && isPublicRoute && pathname !== "/auth/callback") {
      router.push("/dashboard");
    }
  };

  const login = (authToken: string, userData: UserData) => {
    localStorage.setItem("auth_token", authToken);
    setToken(authToken);
    setUser(userData);
    router.push("/dashboard");
  };

  const logout = () => {
    localStorage.removeItem("auth_token");
    setToken(null);
    setUser(null);
    router.push("/login");
  };

  const refreshUser = async () => {
    if (token) {
      await fetchUserData(token);
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
