"use client";

import { useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const res = await api.forgotPassword(email);
      setMessage(res.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao processar.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative">
      <div className="animated-bg" />
      <div className="glass-card w-full max-w-md p-8 relative z-10 fade-in text-center">
        <h1 className="text-2xl font-bold text-white mb-4">Recuperar Senha V2</h1>
        {message && <div className="alert-success mb-4">{message}</div>}
        {error && <div className="alert-error mb-4">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="email" placeholder="Seu email" value={email} onChange={e => setEmail(e.target.value)} className="input-field" required />
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? "Enviando..." : "Enviar instruções"}
          </button>
        </form>
        <Link href="/login" className="block mt-6 text-sm text-indigo-400 hover:text-indigo-300">← Voltar</Link>
      </div>
    </div>
  );
}
