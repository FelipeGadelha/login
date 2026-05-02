"use client";

import { useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/api";

function CallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();

  useEffect(() => {
    const token = searchParams.get("token");
    if (token) {
      // Fetch user data manually and log in
      api.getMe(token)
        .then(user => {
          login(token, user);
        })
        .catch(() => {
          router.push("/login?error=auth_failed");
        });
    } else {
      router.push("/login");
    }
  }, [router, searchParams, login]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animated-bg" />
      <div className="relative z-10 text-center">
        <div className="spinner mx-auto mb-4" style={{ width: 40, height: 40 }} />
        <p className="text-slate-400">Autenticando via Google...</p>
      </div>
    </div>
  );
}

export default function AuthCallbackPage() {
  return (
    <Suspense fallback={<div>Carregando...</div>}>
      <CallbackContent />
    </Suspense>
  );
}
