"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Filter, ChevronDown, ChevronUp } from "lucide-react";
import jobsData from "@/data/jobs.json";
import { JobOpportunity } from "@/types/pinkhub";
import { JobCard } from "@/components/JobCard";

const allJobs = jobsData as JobOpportunity[];

/**
 * Filtros e lista de vagas; lê `q` e `local` da URL para iniciar a busca.
 *
 * @returns O painel de filtros e os cartões.
 */
function VagasContent() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") || "";
  const initialLocal = searchParams.get("local") || "";

  const [filtersOpen, setFiltersOpen] = useState(true);
  const [searchText, setSearchText] = useState(initialQ);
  const [locationText, setLocationText] = useState(initialLocal);
  const [focusFilter, setFocusFilter] = useState<string>("Todas");
  const [modality, setModality] = useState<string>("Todas");
  const [area, setArea] = useState<string>("Todas");
  const [level, setLevel] = useState<string>("Todos");
  const [contractType, setContractType] = useState<string>("Todos");

  /**
   * Áreas presentes nas vagas, sem repetição, para o seletor de filtro.
   */
  const areas = useMemo(
    () => ["Todas", ...Array.from(new Set(allJobs.map((j) => j.area)))],
    []
  );

  /**
   * Vagas que atendem a todos os filtros, com as de foco em mulheres primeiro.
   */
  const filteredJobs = useMemo(() => {
    return allJobs
      .filter((job) => {
        const q = searchText.trim().toLowerCase();
        const loc = locationText.trim().toLowerCase();

        const matchesQ =
          !q ||
          job.title.toLowerCase().includes(q) ||
          job.company.toLowerCase().includes(q) ||
          job.area.toLowerCase().includes(q) ||
          job.summary.toLowerCase().includes(q);

        const matchesLoc =
          !loc ||
          job.location.toLowerCase().includes(loc) ||
          job.modality.toLowerCase().includes(loc);

        const matchesFocus =
          focusFilter === "Todas" ||
          (focusFilter === "Mulheres" && job.isWomenFocused) ||
          (focusFilter === "Geral" && !job.isWomenFocused);

        const matchesModality =
          modality === "Todas" || job.modality === modality;
        const matchesArea = area === "Todas" || job.area === area;
        const matchesLevel = level === "Todos" || job.level === level;
        const matchesContract =
          contractType === "Todos" || job.contractType === contractType;

        return (
          matchesQ &&
          matchesLoc &&
          matchesFocus &&
          matchesModality &&
          matchesArea &&
          matchesLevel &&
          matchesContract
        );
      })
      .sort((a, b) => Number(b.isWomenFocused) - Number(a.isWomenFocused));
  }, [
    searchText,
    locationText,
    focusFilter,
    modality,
    area,
    level,
    contractType,
  ]);

  /**
   * Volta todos os filtros ao valor inicial.
   */
  const clearFilters = () => {
    setSearchText("");
    setLocationText("");
    setFocusFilter("Todas");
    setModality("Todas");
    setArea("Todas");
    setLevel("Todos");
    setContractType("Todos");
  };

  return (
    <div className="bg-pinkhub-section min-h-[70vh] px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 lg:flex-row lg:items-start">
        {/* Sidebar Filtros (conforme Mais vagas.png e Mais vagas-filtros.png) */}
        <aside className="w-full shrink-0 lg:w-64">
          <div className="overflow-hidden rounded-2xl bg-[#f7b8c8] shadow-sm">
            <button
              type="button"
              onClick={() => setFiltersOpen((prev) => !prev)}
              className="flex w-full cursor-pointer items-center justify-between px-5 py-4 text-left"
            >
              <span className="font-display flex items-center gap-2 text-2xl text-[#3f2622]">
                <Filter className="h-5 w-5" />
                Filtros
              </span>
              {filtersOpen ? (
                <ChevronUp className="h-5 w-5 text-[#3f2622]" />
              ) : (
                <ChevronDown className="h-5 w-5 text-[#3f2622]" />
              )}
            </button>

            {filtersOpen && (
              <div className="space-y-4 bg-[#f49fb6] px-5 py-5 text-sm text-[#3f2622]">
                <div>
                  <label className="mb-1 block font-bold">Foco da vaga</label>
                  <select
                    value={focusFilter}
                    onChange={(e) => setFocusFilter(e.target.value)}
                    className="w-full rounded-xl border border-[#3f2622]/25 bg-[#f5ece4] px-3 py-1.5 text-sm focus:outline-none"
                  >
                    <option value="Todas">Todas (mulheres primeiro)</option>
                    <option value="Mulheres">
                      Foco em Mulheres / Afirmativas
                    </option>
                    <option value="Geral">Abertas a Todas as Pessoas</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block font-bold">Palavra-chave</label>
                  <input
                    type="text"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    placeholder="Cargo ou empresa..."
                    className="w-full rounded-xl border border-[#3f2622]/25 bg-[#f5ece4] px-3 py-1.5 text-sm focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block font-bold">Localidade</label>
                  <input
                    type="text"
                    value={locationText}
                    onChange={(e) => setLocationText(e.target.value)}
                    placeholder="Cidade, estado..."
                    className="w-full rounded-xl border border-[#3f2622]/25 bg-[#f5ece4] px-3 py-1.5 text-sm focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block font-bold">Modalidade</label>
                  <select
                    value={modality}
                    onChange={(e) => setModality(e.target.value)}
                    className="w-full rounded-xl border border-[#3f2622]/25 bg-[#f5ece4] px-3 py-1.5 text-sm focus:outline-none"
                  >
                    <option value="Todas">Todas</option>
                    <option value="Remoto">Remoto</option>
                    <option value="Híbrido">Híbrido</option>
                    <option value="Presencial">Presencial</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block font-bold">Área</label>
                  <select
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="w-full rounded-xl border border-[#3f2622]/25 bg-[#f5ece4] px-3 py-1.5 text-sm focus:outline-none"
                  >
                    {areas.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block font-bold">Nível</label>
                  <select
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    className="w-full rounded-xl border border-[#3f2622]/25 bg-[#f5ece4] px-3 py-1.5 text-sm focus:outline-none"
                  >
                    <option value="Todos">Todos</option>
                    <option value="Estágio">Estágio</option>
                    <option value="Júnior">Júnior</option>
                    <option value="Pleno">Pleno</option>
                    <option value="Sênior">Sênior</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block font-bold">Contratação</label>
                  <select
                    value={contractType}
                    onChange={(e) => setContractType(e.target.value)}
                    className="w-full rounded-xl border border-[#3f2622]/25 bg-[#f5ece4] px-3 py-1.5 text-sm focus:outline-none"
                  >
                    <option value="Todos">Todos</option>
                    <option value="CLT">CLT</option>
                    <option value="PJ">PJ</option>
                    <option value="Estágio">Estágio</option>
                    <option value="Freelance">Freelance</option>
                  </select>
                </div>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="w-full cursor-pointer rounded-xl border border-[#3f2622] bg-[#f5ece4] py-2 text-xs font-bold text-[#3f2622] transition hover:bg-white"
                >
                  Limpar filtros
                </button>
              </div>
            )}
          </div>
        </aside>

        {/* Lista de Vagas */}
        <div className="min-w-0 flex-1">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <p className="text-sm font-semibold text-[#3f2622]">
              {filteredJobs.length}{" "}
              {filteredJobs.length === 1
                ? "oportunidade encontrada"
                : "oportunidades encontradas"}
            </p>
          </div>

          {filteredJobs.length === 0 ? (
            <div className="rounded-2xl bg-[#f5ece4] p-8 text-center shadow-sm">
              <p className="font-display text-xl text-[#3f2622]">
                Nenhuma vaga encontrada com esses filtros
              </p>
              <p className="mt-2 text-sm text-[#3f2622]/80">
                Tente limpar os filtros ou buscar por outro termo.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {filteredJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Página de vagas, com `Suspense` para a leitura dos parâmetros da URL.
 *
 * @returns O conteúdo da página.
 */
export default function VagasPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-pinkhub-section min-h-[70vh] px-4 py-12 text-center text-[#3f2622]">
          Carregando vagas...
        </div>
      }
    >
      <VagasContent />
    </Suspense>
  );
}
