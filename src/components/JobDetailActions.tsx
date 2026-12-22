"use client";

import { useRouter } from "next/navigation";
import { Bookmark, ExternalLink } from "lucide-react";
import { usePinkHub } from "@/context/PinkHubContext";

/**
 * Ações da página de detalhes: candidatar-se e salvar a vaga.
 *
 * @param props - Propriedades do componente.
 * @param props.jobId - Identificador da vaga.
 * @param props.applyUrl - Link para a candidatura.
 * @returns Os botões.
 */
export function JobDetailActions({
  jobId,
  applyUrl,
}: {
  jobId: string;
  applyUrl: string;
}) {
  const router = useRouter();
  const { user, isSaved, toggleSaveJob } = usePinkHub();
  const saved = isSaved(jobId);

  /**
   * Salva ou remove a vaga; sem sessão, redireciona para `/entrar`.
   */
  const handleSave = () => {
    if (!user) {
      router.push("/entrar");
      return;
    }
    toggleSaveJob(jobId);
  };

  return (
    <div className="mt-5 flex flex-col gap-2">
      <a
        href={applyUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 rounded-xl bg-[#f7b8c8] px-4 py-2 text-sm font-semibold text-[#3f2622] transition hover:bg-[#f29cb3]"
      >
        Candidatar-se
        <ExternalLink className="h-4 w-4" />
      </a>

      <button
        type="button"
        onClick={handleSave}
        className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#3f2622] px-4 py-2 text-sm font-semibold text-[#3f2622] transition hover:bg-white"
      >
        <Bookmark className="h-4 w-4" fill={saved ? "currentColor" : "none"} />
        {saved ? "Remover vaga salva" : "Salvar vaga"}
      </button>
    </div>
  );
}
