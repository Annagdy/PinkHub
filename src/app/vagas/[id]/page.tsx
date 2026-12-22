import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, Heart } from "lucide-react";
import jobsData from "@/data/jobs.json";
import { JobOpportunity } from "@/types/pinkhub";
import { JobDetailActions } from "@/components/JobDetailActions";
import { CompanyLogo } from "@/components/CompanyLogo";
import { stripHtml } from "@/lib/text";

const jobs = jobsData as JobOpportunity[];

/**
 * Informa ao Next.js quais páginas de vaga devem ser geradas no build.
 *
 * @returns Um parâmetro `id` para cada vaga do `jobs.json`.
 */
export function generateStaticParams() {
  return jobs.map((job) => ({ id: job.id }));
}

/**
 * Lista com um coração como marcador de cada item.
 *
 * @param props - Propriedades do componente.
 * @param props.items - Textos exibidos, um por linha.
 * @returns A lista.
 */
function HeartList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-sm leading-relaxed text-[#3f2622]/90">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start gap-2.5">
          <Heart
            className="mt-1 h-4 w-4 shrink-0 text-[#f29cb3]"
            fill="#f29cb3"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Página de detalhes de uma vaga, com descrição, requisitos, benefícios,
 * dados da empresa e ações de candidatura.
 *
 * @param props - Propriedades da página.
 * @param props.params - Promise com o `id` da vaga vindo da URL.
 * @returns O conteúdo da página; exibe a página 404 se a vaga não existir.
 */
export default async function VagaDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = jobs.find((item) => item.id === id);

  if (!job) {
    notFound();
  }

  return (
    <div>
      {/* Breadcrumb bar conforme Vaga.png */}
      <div className="border-b border-[#3f2622]/15 bg-[#f7d8e1] px-4 py-2.5 sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center gap-2 text-xs font-semibold text-[#3f2622]">
          <Link
            href="/vagas"
            className="inline-flex items-center gap-1 hover:underline"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#f29cb3]">
              <ChevronLeft className="h-3.5 w-3.5" />
            </span>
            <span>Vagas</span>
          </Link>
          <span>&gt;</span>
          <span className="truncate">{job.title}</span>
        </div>
      </div>

      <section className="bg-pinkhub-section px-4 py-8 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_320px] lg:items-start">
          {/* Coluna principal da vaga */}
          <div className="space-y-6">
            <div className="flex items-start gap-4 border-b border-[#3f2622]/30 pb-6">
              <CompanyLogo
                src={job.companyLogo}
                company={job.company}
                sizeClass="h-16 w-16"
              />

              <div className="space-y-2">
                <h1 className="font-display text-3xl text-[#3f2622] sm:text-4xl">
                  {job.title}
                </h1>
                <p className="text-sm font-medium text-[#3f2622]/85">
                  {job.company} · {job.location}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="rounded-full bg-[#f49fb6]/70 px-3 py-0.5 text-xs font-semibold text-[#3f2622]">
                    {job.modality}
                  </span>
                  <span className="rounded-full bg-[#f49fb6]/70 px-3 py-0.5 text-xs font-semibold text-[#3f2622]">
                    {job.contractType}
                  </span>
                  <span className="rounded-full bg-[#f49fb6]/70 px-3 py-0.5 text-xs font-semibold text-[#3f2622]">
                    {job.womenFocusTag}
                  </span>
                  <span className="rounded-full bg-[#f49fb6]/70 px-3 py-0.5 text-xs font-semibold text-[#3f2622]">
                    {job.publishedLabel}
                  </span>
                </div>
              </div>
            </div>

            <div className="border-b border-[#3f2622]/25 pb-6">
              <h2 className="font-display mb-2 text-2xl text-[#3f2622]">
                Sobre o trabalho
              </h2>
              <p className="text-sm leading-relaxed text-[#3f2622]/90">
                {stripHtml(job.aboutWork)}
              </p>
            </div>

            <div className="border-b border-[#3f2622]/25 pb-6">
              <h2 className="font-display mb-3 text-2xl text-[#3f2622]">
                Responsabilidades e atribuições
              </h2>
              <HeartList items={job.responsibilities} />
            </div>

            <div className="border-b border-[#3f2622]/25 pb-6">
              <h2 className="font-display mb-3 text-2xl text-[#3f2622]">
                Requisitos e qualificações
              </h2>

              <div className="space-y-4">
                <div>
                  <h3 className="mb-2 text-sm font-bold text-[#3f2622]">
                    ▸ Necessário:
                  </h3>
                  <div className="pl-3">
                    <HeartList items={job.requirementsRequired} />
                  </div>
                </div>

                {job.requirementsNiceToHave.length > 0 && (
                  <div>
                    <h3 className="mb-2 text-sm font-bold text-[#3f2622]">
                      ▸ Diferenciais:
                    </h3>
                    <div className="pl-3">
                      <HeartList items={job.requirementsNiceToHave} />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h2 className="font-display mb-3 text-2xl text-[#3f2622]">
                Benefícios
              </h2>
              <HeartList items={job.benefits} />
            </div>
          </div>

          {/* Card lateral Sobre a empresa */}
          <aside className="rounded-2xl border-2 border-[#f29cb3] bg-[#f5ece4] p-6 shadow-sm">
            <h2 className="font-display mb-3 text-2xl text-[#3f2622]">
              Sobre a empresa
            </h2>
            <p className="text-sm leading-relaxed text-[#3f2622]/90">
              {job.companyDescription}
            </p>

            <div className="mt-5">
              <p className="font-display text-2xl text-[#3f2622]">
                {job.salaryRange}
              </p>
              <p className="text-xs text-[#3f2622]/70">
                Fonte: {job.sourceApi}
              </p>
            </div>

            <JobDetailActions jobId={job.id} applyUrl={job.applyUrl} />

            <p className="mt-4 text-[11px] leading-snug text-[#3f2622]/75">
              Vagas e dados tirados com base nas APIs públicas, certifique-se de
              verificar as informações nos sites oficiais de vagas.
            </p>
          </aside>
        </div>
      </section>
    </div>
  );
}
