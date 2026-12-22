"use client";

import Link from "next/link";
import { Trash2, User } from "lucide-react";
import jobsData from "@/data/jobs.json";
import { JobOpportunity } from "@/types/pinkhub";
import { usePinkHub } from "@/context/PinkHubContext";

const allJobs = jobsData as JobOpportunity[];

const cardClass = "rounded-2xl border border-[#3f2622]/15 bg-white p-6";

/**
 * Perfil da usuária, dedicado às vagas salvas.
 *
 * @returns O conteúdo da página.
 */
export default function PerfilPage() {
  const { ready, user, savedIds, toggleSaveJob, logout } = usePinkHub();

  if (!ready) return <section className="bg-pinkhub-section min-h-[70vh]" />;

  if (!user) {
    return (
      <section className="bg-pinkhub-section min-h-[70vh] px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-lg rounded-2xl bg-white p-8 text-center shadow-sm">
          <h1 className="font-display text-3xl text-[#3f2622]">
            Perfil não conectado
          </h1>
          <p className="mt-2 text-sm text-[#3f2622]/85">
            Entre ou cadastre-se para ver suas vagas salvas.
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

  const savedJobs = allJobs.filter((job) => savedIds.includes(job.id));
  const total = savedJobs.length;

  return (
    <section className="bg-pinkhub-section min-h-[70vh] px-4 py-10 text-[#3f2622] sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-display text-4xl">Meu Perfil</h1>
        <p className="mt-2 text-base">Acompanhe suas vagas salvas.</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[320px_1fr] lg:items-start">
          <aside className={cardClass}>
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#ffc7c7]">
              <User aria-hidden="true" className="h-12 w-12" />
            </div>
            <h2 className="font-display mt-5 text-3xl break-words">
              {user.nickname}
            </h2>
            <p className="mt-1 text-sm break-all">{user.email}</p>
            <p className="mt-4 inline-block rounded-lg bg-[#f8d7d9] px-3 py-1.5 text-sm font-bold">
              {total} {total === 1 ? "vaga salva" : "vagas salvas"}
            </p>
            <div className="mt-5 border-t border-[#3f2622]/20 pt-5">
              <button
                type="button"
                onClick={logout}
                className="w-full cursor-pointer rounded-xl border border-[#3f2622] px-4 py-2.5 text-sm font-bold transition hover:bg-[#fce7ec]"
              >
                Sair da conta
              </button>
            </div>
          </aside>

          <div className={cardClass}>
            <h2 className="font-display text-2xl">Vagas Salvas</h2>
            <p className="mt-1 text-sm">
              Oportunidades guardadas para candidatura
            </p>

            {total === 0 && (
              <p className="mt-6 text-sm">
                Você ainda não salvou nenhuma vaga.{" "}
                <Link href="/vagas" className="font-bold underline">
                  Explorar vagas
                </Link>
              </p>
            )}

            <ul className="mt-6 space-y-5">
              {savedJobs.map((job) => (
                <li
                  key={job.id}
                  className="rounded-xl border border-[#3f2622]/15 bg-[#fdf9f6] p-5"
                >
                  <h3 className="text-lg font-bold">{job.title}</h3>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-sm">
                    <span>{job.company}</span>
                    <span aria-hidden="true">•</span>
                    <span className="rounded-md bg-[#f8d7d9] px-2.5 py-0.5">
                      {job.modality}
                    </span>
                    <span aria-hidden="true">•</span>
                    <span className="rounded-md bg-[#f5ece4] px-2.5 py-0.5">
                      {job.area}
                    </span>
                  </div>
                  <p className="mt-2 text-xs">
                    {job.womenFocusTag} • {job.publishedLabel}
                  </p>
                  <div className="mt-4 flex items-center gap-5">
                    <Link
                      href={`/vagas/${job.id}`}
                      className="rounded-lg bg-[#3f2622] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#5a3a34]"
                    >
                      Ver vaga
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleSaveJob(job.id)}
                      aria-label={`Remover ${job.title} das vagas salvas`}
                      className="flex cursor-pointer items-center gap-2 text-sm font-bold hover:underline"
                    >
                      <Trash2 aria-hidden="true" className="h-4 w-4" />
                      Remover
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
