"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePinkHub } from "@/context/PinkHubContext";

export default function EntrarPage() {
  const router = useRouter();
  const { user, loginMock } = usePinkHub();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    loginMock(name || "Candidata", email);
    router.push("/perfil");
  };

  if (user) {
    return (
      <section className="bg-pinkhub-section min-h-[70vh] px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-md rounded-2xl border border-[#3f2622]/20 bg-[#f5ece4] p-7 text-center shadow-sm">
          <h1 className="font-display text-3xl text-[#3f2622]">
            Você já está conectada!
          </h1>
          <p className="mt-2 text-sm text-[#3f2622]/80">
            Acesse seu perfil para gerenciar preferências e vagas salvas.
          </p>
          <Link
            href="/perfil"
            className="mt-5 inline-block rounded-full bg-[#f7b8c8] px-6 py-2.5 text-sm font-bold text-[#3f2622] transition hover:bg-[#f29cb3]"
          >
            Ir para meu Perfil →
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-pinkhub-section min-h-[70vh] px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-md rounded-2xl border border-[#3f2622]/20 bg-[#f5ece4] p-7 shadow-sm">
        <h1 className="font-display text-center text-3xl text-[#3f2622]">
          Entrar / Cadastrar
        </h1>
        <p className="mt-2 text-center text-xs text-[#3f2622]/80">
          Crie ou acesse seu perfil para salvar vagas favoritas e personalizar
          suas preferências.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-bold text-[#3f2622]">
              Nome
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Seu nome"
              className="w-full rounded-xl border border-[#3f2622]/30 bg-white px-3.5 py-2 text-sm focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-bold text-[#3f2622]">
              E-mail
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@exemplo.com"
              className="w-full rounded-xl border border-[#3f2622]/30 bg-white px-3.5 py-2 text-sm focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full cursor-pointer rounded-xl bg-[#f7b8c8] py-2.5 text-sm font-bold text-[#3f2622] transition hover:bg-[#f29cb3]"
          >
            Entrar no meu Perfil
          </button>
        </form>
      </div>
    </section>
  );
}
