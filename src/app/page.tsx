import Link from "next/link";
import jobsData from "@/data/jobs.json";
import tipsData from "@/data/tips.json";
import { JobOpportunity, CareerTip } from "@/types/pinkhub";
import { JobCard } from "@/components/JobCard";
import { TipCard } from "@/components/TipCard";

const jobs = jobsData as JobOpportunity[];
const tips = tipsData as CareerTip[];

/**
 * Página inicial: banner, vagas em destaque e dicas.
 *
 * @returns O conteúdo da página.
 */
export default function HomePage() {
  const featuredJobs = [...jobs]
    .sort((a, b) => Number(b.isWomenFocused) - Number(a.isWomenFocused))
    .slice(0, 6);

  return (
    <div className="bg-pinkhub-fluid">
      {/* Hero Banner com /images/landing.svg */}
      <section className="px-4 py-6 sm:px-6">
        <div className="relative mx-auto flex min-h-[290px] max-w-5xl items-center overflow-hidden rounded-3xl bg-[#f3bfd0] shadow-sm sm:min-h-[340px]">
          <img
            src="/images/landing.svg"
            alt="Mulher trabalhando em notebook na PinkHub"
            className="absolute inset-0 h-full w-full object-cover object-right"
          />

          {/* Degradê rosa suave da esquerda para a direita para dar leitura ao título */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#f3bfd0] via-[#f6cad7]/92 to-transparent md:via-[#f6cad7]/70"
          />

          <div className="relative z-10 max-w-xl space-y-4 px-8 py-10 sm:px-14 sm:py-12">
            <div className="inline-flex items-center gap-2.5">
              <img
                src="/images/logo.svg"
                alt="PinkHub"
                className="h-10 w-10 rounded-full"
              />
              <span className="text-3xl font-bold text-[#3f2622]">
                <span className="font-display">Pink</span>
                <span className="font-normal">Hub</span>
              </span>
            </div>
            <h1 className="font-display text-3xl leading-tight text-[#3f2622] sm:text-4xl">
              Sua hub de oportunidades em cor de rosa!
            </h1>
          </div>
        </div>
      </section>

      {/* Vagas em Destaque (transição fluida, sem linha divisória) */}
      <section className="px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-extrabold text-[#3f2622]">
                Vagas em Destaque
              </h2>
              <p className="text-sm text-[#3f2622]/80">
                Oportunidades recentes para explorar sem pressa.
              </p>
            </div>
            <Link
              href="/vagas"
              className="text-sm font-bold text-[#3f2622] no-underline decoration-[#FFC7C7] decoration-2 underline-offset-4 hover:underline"
            >
              Ver mais vagas →
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </section>

      {/* Dicas e Recomendações (transição fluida, sem linha divisória) */}
      <section className="px-4 py-10 pb-14 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-extrabold text-[#3f2622]">
                Dicas e Recomendações
              </h2>
              <p className="text-sm text-[#3f2622]/80">
                Conteúdos práticos para acompanhar seus planos.
              </p>
            </div>
            <Link
              href="/dicas"
              className="text-sm font-bold text-[#3f2622] no-underline decoration-[#FFC7C7] decoration-2 underline-offset-4 hover:underline"
            >
              Ver mais dicas →
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tips.slice(0, 6).map((tip) => (
              <TipCard key={tip.id} tip={tip} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
