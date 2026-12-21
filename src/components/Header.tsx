"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bookmark, Map, Search, User } from "lucide-react";
import { usePinkHub } from "@/context/PinkHubContext";

export function Header() {
  const router = useRouter();
  const { user, savedIds } = usePinkHub();
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (location.trim()) params.set("local", location.trim());
    const qs = params.toString();
    router.push(qs ? `/vagas?${qs}` : "/vagas");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#3f2622]/15 bg-[#f5f0e6]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <img
            src="/images/logo.svg"
            alt="Logo PinkHub"
            className="h-9 w-9 rounded-full"
          />
          <span className="text-2xl font-bold tracking-tight text-[#3f2622]">
            <span className="font-display">Pink</span>
            <span className="font-normal">Hub</span>
          </span>
        </Link>

        {/* Barra de pesquisa conforme imagem de referência */}
        <form
          onSubmit={handleSearch}
          className="order-3 mr-3 flex w-full items-center rounded-2xl border border-[#3f2622] bg-[#f5f0e6] py-1 pl-3 pr-0 lg:order-2 lg:mr-4 lg:w-auto lg:min-w-[490px]"
        >
          <div className="flex flex-1 items-center gap-2 pr-3">
            <Search className="h-4 w-4 shrink-0 text-[#3f2622]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cargo, empresa, área..."
              className="w-full bg-transparent text-sm text-[#3f2622] placeholder-[#3f2622]/65 focus:outline-none"
            />
          </div>

          <span className="h-6 w-px shrink-0 bg-[#3f2622]" />

          <div className="flex flex-1 items-center gap-2 px-3">
            <Map className="h-4 w-4 shrink-0 text-[#3f2622]" />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Cidade, região..."
              className="w-full bg-transparent text-sm text-[#3f2622] placeholder-[#3f2622]/65 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="-mr-3 shrink-0 cursor-pointer rounded-xl bg-[#ffc7c7] px-4 py-2 text-xs font-bold text-[#3f2622] transition hover:bg-[#f7b2c4]"
          >
            Buscar vagas →
          </button>
        </form>

        <div className="order-2 flex items-center gap-2 lg:order-3">
          {user ? (
            <>
              <Link
                href="/salvas"
                className="flex items-center gap-1.5 rounded-full border border-[#3f2622] bg-[#f5f0e6] px-3.5 py-1.5 text-sm font-semibold text-[#3f2622] transition hover:bg-[#fce7ec]"
              >
                <Bookmark className="h-4 w-4" />
                <span>Salvas</span>
                {savedIds.length > 0 && (
                  <span className="rounded-full bg-[#ffc7c7] px-1.5 text-xs">
                    {savedIds.length}
                  </span>
                )}
              </Link>
              <Link
                href="/perfil"
                className="flex items-center gap-1.5 rounded-full bg-[#ffc7c7] px-4 py-1.5 text-sm font-semibold text-[#3f2622] transition hover:bg-[#f7b2c4]"
              >
                <User className="h-4 w-4" />
                <span>Perfil</span>
              </Link>
            </>
          ) : (
            <Link
              href="/entrar"
              className="flex items-center gap-1.5 rounded-full bg-[#ffc7c7] px-4 py-1.5 text-sm font-semibold text-[#3f2622] transition hover:bg-[#f7b2c4]"
            >
              <User className="h-4 w-4" />
              <span>Entrar / Cadastrar</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
