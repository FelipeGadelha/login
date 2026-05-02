"use client";

import { useState } from "react";
import Link from "next/link";
import { forgotPassword } from "@/lib/api";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const result = await forgotPassword(email);
      setMessage(result.message);
      setSent(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Erro ao processar solicitação."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative">
      <div className="animated-bg" />

      <div className="glass-card w-full max-w-md p-8 md:p-10 relative z-10 fade-in">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 mb-4 shadow-lg shadow-amber-500/25">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">
            Recuperar senha
          </h1>
          <p className="text-sm text-slate-400">
            {sent
              ? "Verifique seu email para instruções"
              : "Digite seu email para receber instruções"}
          </p>
        </div>

        {/* Messages */}
        {error && <div className="alert-error mb-6">{error}</div>}
        {message && <div className="alert-success mb-6">{message}</div>}

        {!sent ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="fade-in-delay-1">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-300 mb-2"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                className="input-field"
                required
                autoComplete="email"
              />
            </div>

            <div className="fade-in-delay-2">
              <button
                type="submit"
                disabled={loading}
                className="btn-primary"
                id="forgot-submit"
              >
                <span className="flex items-center justify-center gap-2">
                  {loading && <div className="spinner" />}
                  {loading ? "Enviando..." : "Enviar instruções"}
                </span>
              </button>
            </div>
          </form>
        ) : (
          <div className="text-center fade-in-delay-1">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <p className="text-slate-300 text-sm">
              Se uma conta existir com este email, as instruções foram enviadas.
            </p>
          </div>
        )}

        {/* Back */}
        <p className="text-center text-sm text-slate-400 mt-6 fade-in-delay-2">
          <Link
            href="/login"
            className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
          >
            ← Voltar ao login
          </Link>
        </p>
      </div>
    </div>
  );
}
