"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bookmark } from "lucide-react";
import { JobOpportunity } from "@/types/pinkhub";
import { usePinkHub } from "@/context/PinkHubContext";
import { CompanyLogo } from "@/components/CompanyLogo";
import { stripHtml } from "@/lib/text";

/**
 * Cartão resumido de uma vaga, com botão para salvar.
 *
 * @param props - Propriedades do componente.
 * @param props.job - Vaga exibida.
 * @returns O cartão.
 */
export function JobCard({ job }: { job: JobOpportunity }) {
  const router = useRouter();
  const { user, isSaved, toggleSaveJob } = usePinkHub();
  const saved = isSaved(job.id);

  /**
   * Salva ou remove a vaga; sem sessão, redireciona para `/entrar`.
   */
  const handleSave = () => {
    if (!user) {
      router.push("/entrar");
      return;
    }
    toggleSaveJob(job.id);
  };

  return (
    <article className="min-w-0 flex flex-col justify-between rounded-2xl bg-[#f5ece4] p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div>
        <div className="mb-3 flex items-start gap-3">
          <CompanyLogo src={job.companyLogo} company={job.company} />
          <div className="min-w-0">
            <p className="line-clamp-3 break-words text-sm leading-relaxed text-[#3f2622]/90">
              {job.company}
            </p>
            <h3 className="font-display line-clamp-2 break-words text-xl leading-tight text-[#3f2622]">
              {job.title}
            </h3>
          </div>
        </div>

        <div className="mb-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-[#fce7ec] px-2.5 py-0.5 text-[11px] font-semibold text-[#3f2622]">
            {job.modality}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-[#3f2622] ${
              job.isWomenFocused ? "bg-[#f7b8c8]/80" : "bg-[#e7dcd6]"
            }`}
          >
            {job.womenFocusTag}
          </span>
        </div>

        <p className="line-clamp-3 text-sm leading-relaxed text-[#3f2622]/90">
          {stripHtml(job.summary)}
        </p>
      </div>

      <div className="mt-4 border-t border-[#3f2622]/40 pt-3">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={handleSave}
            title={
              user
                ? saved
                  ? "Remover vaga salva"
                  : "Salvar vaga"
                : "Entre no seu perfil para salvar vagas"
            }
            aria-label={
              user
                ? saved
                  ? "Remover vaga salva"
                  : "Salvar vaga"
                : "Entre no seu perfil para salvar vagas"
            }
            className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg transition ${
              saved
                ? "bg-[#f29cb3] text-[#3f2622]"
                : "bg-[#f7b8c8]/70 text-[#3f2622] hover:bg-[#f7b8c8]"
            }`}
          >
            <Bookmark className="h-4 w-4" fill={saved ? "currentColor" : "none"} />
          </button>

          <Link
            href={`/vagas/${job.id}`}
            className="rounded-xl bg-[#f7b8c8] px-4 py-1.5 text-sm font-semibold text-[#3f2622] transition hover:bg-[#f29cb3]"
          >
            Ver Vaga
          </Link>
        </div>
      </div>
    </article>
  );
}
