"use client";

import Link from "next/link";
import jobsData from "@/data/jobs.json";
import { JobOpportunity } from "@/types/pinkhub";
import { usePinkHub } from "@/context/PinkHubContext";
import { JobCard } from "@/components/JobCard";

const allJobs = jobsData as JobOpportunity[];

export default function SalvasPage() {
  const { user, savedIds } = usePinkHub();
  const savedJobs = allJobs.filter((job) => savedIds.includes(job.id));

  if (!user) {
    return (
      <section className="bg-pinkhub-section min-h-[70vh] px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-lg rounded-2xl bg-[#f5ece4] p-8 text-center shadow-sm">
          <h1 className="font-display text-3xl text-[#3f2622]">
            Entre para ver suas vagas salvas
          </h1>
          <p className="mt-2 text-sm text-[#3f2622]/85">
            O recurso de salvar vagas é exclusivo para quem tem um perfil na
            PinkHub.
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

  return (
    <section className="bg-pinkhub-section min-h-[70vh] px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6">
          <h1 className="font-display text-3xl text-[#3f2622]">Vagas Salvas</h1>
          <p className="mt-1 text-sm text-[#3f2622]/80">
            Suas oportunidades favoritas, {user.nickname}, ficam guardadas aqui
            para revisar com calma.
          </p>
        </div>

        {savedJobs.length === 0 ? (
          <div className="rounded-2xl bg-[#f5ece4] p-8 text-center shadow-sm">
            <p className="font-display text-xl text-[#3f2622]">
              Você ainda não salvou nenhuma vaga
            </p>
            <p className="mt-2 text-sm text-[#3f2622]/80">
              Clique no ícone de marcador nos cards de vagas para adicioná-las à
              sua lista.
            </p>
            <Link
              href="/vagas"
              className="mt-4 inline-block rounded-full bg-[#f7b8c8] px-5 py-2 text-sm font-bold text-[#3f2622] transition hover:bg-[#f29cb3]"
            >
              Explorar vagas →
            </Link>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {savedJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
