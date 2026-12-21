"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Bookmark, ChevronRight } from "lucide-react";
import { usePinkHub } from "@/context/PinkHubContext";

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

  const handleSave = () => {
    if (!user) {
      router.push("/entrar");
      return;
    }
    toggleSaveJob(jobId);
  };

  return (
    <div className="mt-5 space-y-3">
      <a
        href={applyUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex w-full items-center justify-center gap-1 rounded-xl bg-[#f7b8c8] px-4 py-2.5 text-base font-bold text-[#3f2622] shadow-xs transition hover:bg-[#f29cb3]"
      >
        <span>Candidatar-se</span>
        <ChevronRight className="h-4 w-4" />
      </a>

      <button
        type="button"
        onClick={handleSave}
        className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#3f2622] px-4 py-2 text-sm font-bold text-[#3f2622] transition ${
          saved ? "bg-[#fce7ec]" : "bg-[#f5ece4] hover:bg-[#fce7ec]"
        }`}
      >
        <Bookmark className="h-4 w-4" fill={saved ? "currentColor" : "none"} />
        <span>
          {!user
            ? "Entrar para Salvar"
            : saved
              ? "Vaga Salva"
              : "Salvar Vaga"}
        </span>
      </button>
    </div>
  );
}
