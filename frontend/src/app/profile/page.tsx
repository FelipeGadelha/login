"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { updateProfile, changePassword } from "@/lib/api";

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();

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
  const [initialized, setInitialized] = useState(false);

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

  if (!initialized && session.user?.name) {
    setName(session.user.name);
    setInitialized(true);
  }

  const user = session.user;
  const provider = user?.provider;
  const backendToken = user?.backendToken || "";
  const isLocalUser = !provider || provider !== "google";

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileMsg("");
    setProfileError("");
    setLoadingProfile(true);

    try {
      await updateProfile(backendToken, name);
      setProfileMsg("Perfil atualizado com sucesso!");
    } catch (err) {
      setProfileError(
        err instanceof Error ? err.message : "Erro ao atualizar perfil."
      );
    } finally {
      setLoadingProfile(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordMsg("");
    setPasswordError("");

    if (newPassword !== confirmNewPassword) {
      setPasswordError("As senhas não coincidem.");
      return;
    }

    if (newPassword.length < 6) {
      setPasswordError("A nova senha deve ter no mínimo 6 caracteres.");
      return;
    }

    setLoadingPassword(true);

    try {
      const result = await changePassword(
        backendToken,
        currentPassword,
        newPassword
      );
      setPasswordMsg(result.message);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
    } catch (err) {
      setPasswordError(
        err instanceof Error ? err.message : "Erro ao alterar senha."
      );
    } finally {
      setLoadingPassword(false);
    }
  };

  return (
    <div className="min-h-screen relative">
      <div className="animated-bg" />

      <div className="relative z-10">
        {/* Navbar */}
        <nav className="border-b border-white/5 backdrop-blur-lg bg-black/20">
          <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link
                href="/dashboard"
                className="text-slate-400 hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </Link>
              <span className="text-lg font-semibold text-white">Perfil</span>
            </div>
          </div>
        </nav>

        <main className="max-w-4xl mx-auto px-6 py-10">
          {/* Avatar & Info */}
          <div className="glass-card p-8 mb-8 fade-in">
            <div className="flex items-center gap-6">
              {user?.image ? (
                <img
                  src={user.image}
                  alt="Avatar"
                  className="w-20 h-20 rounded-2xl object-cover border-2 border-white/10"
                />
              ) : (
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-3xl font-bold text-white">
                  {user?.name?.charAt(0).toUpperCase() || "U"}
                </div>
              )}
              <div>
                <h1 className="text-2xl font-bold text-white">{user?.name}</h1>
                <p className="text-slate-400">{user?.email}</p>
                <span className="inline-block mt-2 text-xs px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  {isLocalUser ? "Conta Local" : "Google Account"}
                </span>
              </div>
            </div>
          </div>

          {/* Edit Profile */}
          <div className="glass-card p-8 mb-8 fade-in-delay-1">
            <h2 className="text-lg font-semibold text-white mb-6">
              Editar Perfil
            </h2>

            {profileMsg && (
              <div className="alert-success mb-4">{profileMsg}</div>
            )}
            {profileError && (
              <div className="alert-error mb-4">{profileError}</div>
            )}

            <form onSubmit={handleUpdateProfile} className="space-y-5">
              <div>
                <label
                  htmlFor="profileName"
                  className="block text-sm font-medium text-slate-300 mb-2"
                >
                  Nome
                </label>
                <input
                  id="profileName"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input-field max-w-md"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loadingProfile}
                className="btn-primary !w-auto !px-8"
              >
                <span className="flex items-center gap-2">
                  {loadingProfile && <div className="spinner" />}
                  {loadingProfile ? "Salvando..." : "Salvar Alterações"}
                </span>
              </button>
            </form>
          </div>

          {/* Change Password (only for local users) */}
          {isLocalUser && (
            <div className="glass-card p-8 fade-in-delay-2">
              <h2 className="text-lg font-semibold text-white mb-6">
                Alterar Senha
              </h2>

              {passwordMsg && (
                <div className="alert-success mb-4">{passwordMsg}</div>
              )}
              {passwordError && (
                <div className="alert-error mb-4">{passwordError}</div>
              )}

              <form onSubmit={handleChangePassword} className="space-y-5">
                <div>
                  <label
                    htmlFor="currentPassword"
                    className="block text-sm font-medium text-slate-300 mb-2"
                  >
                    Senha atual
                  </label>
                  <input
                    id="currentPassword"
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="input-field max-w-md"
                    required
                    autoComplete="current-password"
                  />
                </div>

                <div>
                  <label
                    htmlFor="newPassword"
                    className="block text-sm font-medium text-slate-300 mb-2"
                  >
                    Nova senha
                  </label>
                  <input
                    id="newPassword"
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    className="input-field max-w-md"
                    required
                    autoComplete="new-password"
                  />
                </div>

                <div>
                  <label
                    htmlFor="confirmNewPassword"
                    className="block text-sm font-medium text-slate-300 mb-2"
                  >
                    Confirmar nova senha
                  </label>
                  <input
                    id="confirmNewPassword"
                    type="password"
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    className="input-field max-w-md"
                    required
                    autoComplete="new-password"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loadingPassword}
                  className="btn-primary !w-auto !px-8"
                >
                  <span className="flex items-center gap-2">
                    {loadingPassword && <div className="spinner" />}
                    {loadingPassword ? "Alterando..." : "Alterar Senha"}
                  </span>
                </button>
              </form>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
