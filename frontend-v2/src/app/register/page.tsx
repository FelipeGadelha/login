"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/api";

export default function RegisterPage() {
  const { login } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("As senhas não coincidem.");
      return;
    }

    setLoading(true);

    try {
      const data = await api.register(name, email, password);
      login(data.token, data.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao criar conta.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative">
      <div className="animated-bg" />

      <div className="glass-card w-full max-w-md p-8 md:p-10 relative z-10 fade-in">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 mb-4 shadow-lg shadow-emerald-500/25">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">Criar conta V2</h1>
          <p className="text-sm text-slate-400">Preencha os dados (Autenticação Manual)</p>
        </div>

        {error && <div className="alert-error mb-6 fade-in">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="fade-in-delay-1">
            <label className="block text-sm font-medium text-slate-300 mb-2">Nome completo</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Seu nome"
              className="input-field"
              required
            />
          </div>

          <div className="fade-in-delay-1">
            <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              className="input-field"
              required
            />
          </div>

          <div className="fade-in-delay-2">
            <label className="block text-sm font-medium text-slate-300 mb-2">Senha</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mínimo 6 caracteres"
              className="input-field"
              required
            />
          </div>

          <div className="fade-in-delay-2">
            <label className="block text-sm font-medium text-slate-300 mb-2">Confirmar senha</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repita a senha"
              className="input-field"
              required
            />
          </div>

          <div className="fade-in-delay-3 pt-1">
            <button type="submit" disabled={loading} className="btn-primary">
              <span className="flex items-center justify-center gap-2">
                {loading && <div className="spinner" />}
                {loading ? "Criando conta..." : "Criar conta"}
              </span>
            </button>
          </div>
        </form>

        <p className="text-center text-sm text-slate-400 mt-6 fade-in-delay-3">
          Já tem uma conta? <Link href="/login" className="text-indigo-400 hover:text-indigo-300 font-medium">Fazer login</Link>
        </p>
      </div>
    </div>
  );
}
