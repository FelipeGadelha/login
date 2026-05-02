"use client";

import { useAuth } from "@/context/AuthContext";
import Link from "next/link";

export default function DashboardPage() {
  const { user, logout, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animated-bg" />
        <div className="spinner" style={{ width: 40, height: 40 }} />
      </div>
    );
  }

  if (!user) return null; // AuthContext handles redirect

  return (
    <div className="min-h-screen relative">
      <div className="animated-bg" />

      <div className="relative z-10">
        <nav className="border-b border-white/5 backdrop-blur-lg bg-black/20">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-lg font-semibold text-white">Dashboard V2</span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/profile" className="btn-secondary text-sm">Perfil</Link>
              <button onClick={logout} className="btn-danger text-sm">Sair</button>
            </div>
          </div>
        </nav>

        <main className="max-w-6xl mx-auto px-6 py-10">
          <div className="mb-10 fade-in">
            <h1 className="text-3xl font-bold text-white mb-2">Olá, {user.name}! 👋</h1>
            <p className="text-slate-400">Este painel usa autenticação manual (React Context + LocalStorage).</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="stat-card fade-in-delay-1">
              <h3 className="text-sm font-medium text-slate-400 mb-3">Usuário</h3>
              <p className="text-xl font-bold text-white">{user.name}</p>
              <p className="text-xs text-slate-500 mt-1">{user.email}</p>
            </div>
            <div className="stat-card fade-in-delay-2">
              <h3 className="text-sm font-medium text-slate-400 mb-3">Permissão</h3>
              <p className="text-xl font-bold text-white">{user.role}</p>
            </div>
            <div className="stat-card fade-in-delay-3">
              <h3 className="text-sm font-medium text-slate-400 mb-3">Status</h3>
              <p className="text-xl font-bold text-emerald-400">Autenticado</p>
            </div>
          </div>

          <div className="glass-card p-8 fade-in-delay-3">
            <h2 className="text-lg font-semibold text-white mb-6">Token JWT Salvo</h2>
            <div className="p-4 bg-black/40 rounded-lg overflow-x-auto">
              <code className="text-xs text-indigo-300 break-all">
                {localStorage.getItem("auth_token")}
              </code>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
