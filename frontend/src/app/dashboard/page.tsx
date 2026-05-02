"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animated-bg" />
        <div className="spinner" style={{ width: 40, height: 40 }} />
      </div>
    );
  }

  if (!session) {
    router.push("/login");
    return null;
  }

  const user = session.user;
  const role = session.user?.role || "USER";

  const handleLogout = () => {
    signOut({ callbackUrl: "/login" });
  };

  return (
    <div className="min-h-screen relative">
      <div className="animated-bg" />

      <div className="relative z-10">
        {/* Navbar */}
        <nav className="border-b border-white/5 backdrop-blur-lg bg-black/20">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-lg font-semibold text-white">Dashboard</span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/profile" className="btn-secondary text-sm">
                Perfil
              </Link>
              <button onClick={handleLogout} className="btn-danger text-sm">
                Sair
              </button>
            </div>
          </div>
        </nav>

        {/* Content */}
        <main className="max-w-6xl mx-auto px-6 py-10">
          {/* Welcome */}
          <div className="mb-10 fade-in">
            <h1 className="text-3xl font-bold text-white mb-2">
              Olá, {user?.name || "Usuário"}! 👋
            </h1>
            <p className="text-slate-400">
              Bem-vindo ao seu painel. Aqui você pode gerenciar sua conta.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="stat-card fade-in-delay-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                  <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h3 className="text-sm font-medium text-slate-400">Conta</h3>
              </div>
              <p className="text-xl font-bold text-white">{user?.name}</p>
              <p className="text-xs text-slate-500 mt-1">{user?.email}</p>
            </div>

            <div className="stat-card fade-in-delay-2">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                  <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-sm font-medium text-slate-400">Role</h3>
              </div>
              <p className="text-xl font-bold text-white">{role}</p>
              <p className="text-xs text-slate-500 mt-1">
                {role === "ADMIN" ? "Acesso total ao sistema" : "Acesso padrão"}
              </p>
            </div>

            <div className="stat-card fade-in-delay-3">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                  <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3 className="text-sm font-medium text-slate-400">Status</h3>
              </div>
              <p className="text-xl font-bold text-emerald-400">Ativo</p>
              <p className="text-xs text-slate-500 mt-1">Sessão autenticada</p>
            </div>
          </div>

          {/* User Info Card */}
          <div className="glass-card p-8 fade-in-delay-3">
            <h2 className="text-lg font-semibold text-white mb-6">Informações da Conta</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center gap-4">
                {user?.image ? (
                  <img
                    src={user.image}
                    alt="Avatar"
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-white/10"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-2xl font-bold text-white">
                    {user?.name?.charAt(0).toUpperCase() || "U"}
                  </div>
                )}
                <div>
                  <p className="text-white font-medium">{user?.name}</p>
                  <p className="text-sm text-slate-400">{user?.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 md:justify-end">
                <Link href="/profile" className="btn-primary !w-auto !px-6">
                  <span>Editar Perfil</span>
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
