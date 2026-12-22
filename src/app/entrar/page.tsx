"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePinkHub } from "@/context/PinkHubContext";

/**
 * Tela de login e de cadastro.
 *
 * @returns O conteúdo da página.
 */
export default function EntrarPage() {
  const router = useRouter();
  const { user, register, login } = usePinkHub();
  const [isNew, setIsNew] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [nickname, setNickname] = useState("");
  const [email, setEmail] = useState("");

  /**
   * Cadastra ou autentica e, se der certo, abre o perfil.
   *
   * @param e - Evento de envio do formulário.
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (isNew && !nickname.trim()) return setError("Informe um nickname.");
    setBusy(true);
    const failure = isNew
      ? await register(nickname, email, password)
      : await login(email, password);
    setBusy(false);
    if (failure) return setError(failure);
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
            Acesse seu perfil para ver suas vagas salvas.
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
          {isNew ? "Criar conta" : "Entrar"}
        </h1>
        <p className="mt-2 text-center text-xs text-[#3f2622]/80">
          Acesse sua conta para salvar e ver suas vagas favoritas.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {isNew && (
            <div>
              <label htmlFor="nickname" className="mb-1 block text-sm font-bold text-[#3f2622]">
                Nickname
              </label>
              <input
                id="nickname"
                type="text"
                required
                maxLength={30}
                autoComplete="nickname"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="Como quer ser chamada"
                className="w-full rounded-xl border border-[#3f2622]/30 bg-white px-3.5 py-2 text-sm focus:outline-none"
              />
            </div>
          )}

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

          <div>
            <label htmlFor="senha" className="mb-1 block text-sm font-bold text-[#3f2622]">
              Senha
            </label>
            <input
              id="senha"
              type="password"
              required
              minLength={isNew ? 8 : undefined}
              autoComplete={isNew ? "new-password" : "current-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={isNew ? "Mínimo de 8 caracteres" : "Sua senha"}
              className="w-full rounded-xl border border-[#3f2622]/30 bg-white px-3.5 py-2 text-sm focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="text-sm font-semibold text-[#a3324f]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="w-full cursor-pointer rounded-xl bg-[#f7b8c8] py-2.5 text-sm font-bold text-[#3f2622] transition hover:bg-[#f29cb3] disabled:opacity-60"
          >
            {busy ? "Aguarde..." : isNew ? "Criar conta" : "Entrar"}
          </button>

          <button
            type="button"
            onClick={() => {
              setIsNew(!isNew);
              setError("");
            }}
            className="w-full cursor-pointer text-sm text-[#3f2622] underline"
          >
            {isNew ? "Já tenho conta" : "Ainda não tenho conta"}
          </button>
        </form>
      </div>
    </section>
  );
}
