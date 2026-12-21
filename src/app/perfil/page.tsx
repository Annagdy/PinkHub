"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Bookmark, LogOut, User } from "lucide-react";
import { usePinkHub } from "@/context/PinkHubContext";

export default function PerfilPage() {
  const { user, savedIds, updateProfile, logoutMock } = usePinkHub();

  const [name, setName] = useState("");
  const [area, setArea] = useState("Tecnologia");
  const [preferredModality, setPreferredModality] = useState("Remoto");
  const [bio, setBio] = useState("");
  const [savedFeedback, setSavedFeedback] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setArea(user.area || "Tecnologia");
      setPreferredModality(user.preferredModality || "Remoto");
      setBio(user.bio || "");
    }
  }, [user]);

  if (!user) {
    return (
      <section className="bg-pinkhub-section min-h-[70vh] px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-lg rounded-2xl bg-[#f5ece4] p-8 text-center shadow-sm">
          <h1 className="font-display text-3xl text-[#3f2622]">
            Perfil não conectado
          </h1>
          <p className="mt-2 text-sm text-[#3f2622]/85">
            Entre ou cadastre-se para acessar seu perfil e salvar vagas.
          </p>
          <Link
            href="/entrar"
            className="mt-5 inline-block rounded-full bg-[#f7b8c8] px-6 py-2.5 text-sm font-bold text-[#3f2622] transition hover:bg-[#f29cb3]"
          >
            Entrar / Cadastrar →
          </Link>
        </div>
      </section>
    );
  }

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, area, preferredModality, bio });
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2500);
  };

  return (
    <section className="bg-pinkhub-section min-h-[70vh] px-4 py-10 sm:px-6">
      <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[280px_1fr] lg:items-start">
        {/* Card resumo do perfil */}
        <aside className="rounded-2xl border border-[#3f2622]/20 bg-[#f5ece4] p-6 shadow-sm">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#f7b8c8] text-[#3f2622]">
              <User className="h-10 w-10" />
            </div>
            <h1 className="font-display mt-3 text-2xl text-[#3f2622]">
              {user.name}
            </h1>
            <p className="text-xs text-[#3f2622]/75">{user.email}</p>
          </div>

          <div className="mt-6 space-y-2 border-t border-[#3f2622]/20 pt-4">
            <Link
              href="/salvas"
              className="flex w-full items-center justify-between rounded-xl bg-[#fce7ec] px-4 py-2.5 text-sm font-bold text-[#3f2622] transition hover:bg-[#f7b8c8]"
            >
              <span className="flex items-center gap-2">
                <Bookmark className="h-4 w-4" />
                Vagas Salvas
              </span>
              <span className="rounded-full bg-white px-2 py-0.5 text-xs">
                {savedIds.length}
              </span>
            </Link>

            <button
              type="button"
              onClick={logoutMock}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#3f2622] bg-white px-4 py-2 text-sm font-bold text-[#3f2622] transition hover:bg-[#fce7ec]"
            >
              <LogOut className="h-4 w-4" />
              Sair da conta
            </button>
          </div>
        </aside>

        {/* Formulário de preferências do perfil */}
        <div className="rounded-2xl border border-[#3f2622]/20 bg-[#f5ece4] p-6 shadow-sm sm:p-8">
          <h2 className="font-display text-3xl text-[#3f2622]">Meu Perfil</h2>
          <p className="mt-1 text-sm text-[#3f2622]/80">
            Personalize seus dados e preferências de carreira na PinkHub.
          </p>

          <form onSubmit={handleSaveProfile} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-bold text-[#3f2622]">
                  Nome
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-[#3f2622]/25 bg-white px-3.5 py-2 text-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-bold text-[#3f2622]">
                  E-mail
                </label>
                <input
                  type="email"
                  disabled
                  value={user.email}
                  className="w-full rounded-xl border border-[#3f2622]/15 bg-[#e9dfd8] px-3.5 py-2 text-sm text-[#3f2622]/70"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-bold text-[#3f2622]">
                  Área de interesse
                </label>
                <select
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full rounded-xl border border-[#3f2622]/25 bg-white px-3.5 py-2 text-sm focus:outline-none"
                >
                  <option value="Tecnologia">Tecnologia</option>
                  <option value="Dados">Dados</option>
                  <option value="Design">Design</option>
                  <option value="Produto">Produto</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Atendimento / Operações">
                    Atendimento / Operações
                  </option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-bold text-[#3f2622]">
                  Modalidade preferida
                </label>
                <select
                  value={preferredModality}
                  onChange={(e) => setPreferredModality(e.target.value)}
                  className="w-full rounded-xl border border-[#3f2622]/25 bg-white px-3.5 py-2 text-sm focus:outline-none"
                >
                  <option value="Remoto">Remoto</option>
                  <option value="Híbrido">Híbrido</option>
                  <option value="Presencial">Presencial</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-sm font-bold text-[#3f2622]">
                Sobre você / objetivos
              </label>
              <textarea
                rows={4}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Conte brevemente sua experiência e o que busca nos próximos passos..."
                className="w-full rounded-xl border border-[#3f2622]/25 bg-white px-3.5 py-2 text-sm focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                className="cursor-pointer rounded-xl bg-[#f7b8c8] px-6 py-2.5 text-sm font-bold text-[#3f2622] transition hover:bg-[#f29cb3]"
              >
                Salvar alterações
              </button>
              {savedFeedback && (
                <span className="text-sm font-semibold text-[#3f2622]">
                  Perfil atualizado!
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
