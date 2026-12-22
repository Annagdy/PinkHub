"use client";

import React, { useState } from "react";
import { Building2 } from "lucide-react";

/**
 * Logo da empresa, com iniciais ou ícone como alternativa se a imagem falhar.
 *
 * @param props - Propriedades do componente.
 * @param props.src - URL da logo.
 * @param props.company - Nome da empresa.
 * @param props.sizeClass - Classes Tailwind de tamanho.
 * @returns O quadro com a logo.
 */
export function CompanyLogo({
  src,
  company,
  sizeClass = "h-12 w-12",
}: {
  src?: string;
  company: string;
  sizeClass?: string;
}) {
  const [failed, setFailed] = useState(false);

  const initials = company
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() || "")
    .join("");

  return (
    <div
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 shadow-xs ${sizeClass}`}
    >
      {src && !failed ? (
        <img
          src={src}
          alt={`Logo ${company}`}
          onError={() => setFailed(true)}
          className="h-full w-full object-contain"
        />
      ) : initials ? (
        <span className="font-display text-base text-[#c95c7c]">
          {initials}
        </span>
      ) : (
        <Building2 className="h-6 w-6 text-[#c95c7c]" />
      )}
    </div>
  );
}
