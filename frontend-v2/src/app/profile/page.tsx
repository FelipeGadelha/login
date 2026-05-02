"use client";

import { useAuth } from "@/context/AuthContext";
import { useState, useEffect } from "react";
import Link from "next/link";
import { api } from "@/lib/api";

export default function ProfilePage() {
  const { user, token, loading, refreshUser } = useAuth();
  const [name, setName] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  const [profileMsg, setProfileMsg] = useState("");
  const [profileError, setProfileError] = useState("");
  const [passwordMsg, setPasswordMsg] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [loadingPassword, setLoadingPassword] = useState(false);

  useEffect(() => {
    if (user) setName(user.name);
  }, [user]);

  if (loading) return <div className="spinner" />;
  if (!user || !token) return null;

  const isLocalUser = user.provider === "LOCAL";

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileMsg("");
    setProfileError("");
    setLoadingProfile(true);

    try {
      await api.updateProfile(token, name);
      await refreshUser();
      setProfileMsg("Perfil atualizado!");
    } catch (err) {
      setProfileError(err instanceof Error ? err.message : "Erro ao atualizar.");
    } finally {
      setLoadingProfile(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordMsg("");
    setPasswordError("");

    if (newPassword !== confirmNewPassword) {
      setPasswordError("Senhas não coincidem.");
      return;
    }

    setLoadingPassword(true);

    try {
      const result = await api.changePassword(token, currentPassword, newPassword);
      setPasswordMsg(result.message);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
    } catch (err) {
      setPasswordError(err instanceof Error ? err.message : "Erro ao alterar.");
    } finally {
      setLoadingPassword(false);
    }
  };

  return (
    <div className="min-h-screen relative">
      <div className="animated-bg" />
      <div className="relative z-10">
        <nav className="border-b border-white/5 backdrop-blur-lg bg-black/20">
          <div className="max-w-4xl mx-auto px-6 py-4 flex items-center gap-3">
            <Link href="/dashboard" className="text-slate-400 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </Link>
            <span className="text-lg font-semibold text-white">Perfil V2</span>
          </div>
        </nav>

        <main className="max-w-4xl mx-auto px-6 py-10">
          <div className="glass-card p-8 mb-8 fade-in">
            <h2 className="text-lg font-semibold text-white mb-6">Dados do Usuário</h2>
            {profileMsg && <div className="alert-success mb-4">{profileMsg}</div>}
            {profileError && <div className="alert-error mb-4">{profileError}</div>}
            <form onSubmit={handleUpdateProfile} className="space-y-5">
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input-field max-w-md" required />
              <button type="submit" disabled={loadingProfile} className="btn-primary !w-auto !px-8">
                {loadingProfile ? "Salvando..." : "Salvar"}
              </button>
            </form>
          </div>

          {isLocalUser && (
            <div className="glass-card p-8 fade-in-delay-2">
              <h2 className="text-lg font-semibold text-white mb-6">Alterar Senha</h2>
              {passwordMsg && <div className="alert-success mb-4">{passwordMsg}</div>}
              {passwordError && <div className="alert-error mb-4">{passwordError}</div>}
              <form onSubmit={handleChangePassword} className="space-y-4">
                <input type="password" placeholder="Senha atual" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className="input-field max-w-md" required />
                <input type="password" placeholder="Nova senha" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="input-field max-w-md" required />
                <input type="password" placeholder="Confirmar nova" value={confirmNewPassword} onChange={(e) => setConfirmNewPassword(e.target.value)} className="input-field max-w-md" required />
                <button type="submit" disabled={loadingPassword} className="btn-primary !w-auto !px-8">
                  {loadingPassword ? "Alterando..." : "Alterar"}
                </button>
              </form>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
