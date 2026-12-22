import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, ExternalLink, Sparkles } from "lucide-react";
import tipsData from "@/data/tips.json";
import { CareerTip } from "@/types/pinkhub";

const tips = tipsData as CareerTip[];

/**
 * Lista as rotas de dicas geradas no build estático.
 *
 * @returns Um `{ id }` para cada dica.
 */
export function generateStaticParams() {
  return tips.map((tip) => ({ id: tip.id }));
}

/**
 * Página de uma dica; responde 404 se o identificador não existir.
 *
 * @param props - Propriedades da rota.
 * @param props.params - Promessa com o `id` da dica.
 * @returns O conteúdo da dica.
 */
export default async function DicaDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tip = tips.find((item) => item.id === id);

  if (!tip) {
    notFound();
  }

  return (
    <div>
      {/* Breadcrumb bar conforme Noticia.png */}
      <div className="border-b border-[#3f2622]/15 bg-[#f7d8e1] px-4 py-2.5 sm:px-6">
        <div className="mx-auto flex max-w-5xl items-center gap-2 text-xs font-semibold text-[#3f2622]">
          <Link
            href="/dicas"
            className="inline-flex items-center gap-1 hover:underline"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#f29cb3]">
              <ChevronLeft className="h-3.5 w-3.5" />
            </span>
            <span>Dicas e Recomendações</span>
          </Link>
          <span>&gt;</span>
          <span className="truncate">{tip.title}</span>
        </div>
      </div>

      <section className="bg-pinkhub-section px-4 py-10 sm:px-6">
        <article className="bg-newspaper-sheet mx-auto max-w-4xl border border-[#3f2622]/20 p-6 sm:p-10">
          <h1 className="font-display text-center text-3xl text-[#3f2622] sm:text-5xl">
            {tip.title}
          </h1>

          <div className="font-display mt-6 flex items-center justify-between border-b border-[#3f2622]/45 pb-2 text-sm text-[#3f2622]">
            <span>{tip.area}</span>
            <span>{tip.date}</span>
          </div>

          <div className="mt-6 space-y-5 text-base leading-relaxed text-[#3f2622]/90">
            <div className="float-none mb-4 overflow-hidden border border-[#3f2622]/20 bg-[#d9d4d2] sm:float-left sm:mr-6 sm:w-64">
              {tip.imageUrl ? (
                <img
                  src={tip.imageUrl}
                  alt={tip.imageAlt}
                  className="h-44 w-full object-cover"
                />
              ) : (
                <div className="flex h-44 w-full items-center justify-center p-4 text-center">
                  <div className="space-y-2 text-[#3f2622]/75">
                    <Sparkles className="mx-auto h-7 w-7 text-[#c95c7c]" />
                    <p className="text-xs font-semibold">{tip.imageAlt}</p>
                  </div>
                </div>
              )}
            </div>

            {tip.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="clear-both mt-10 border-t border-[#3f2622]/45 pt-6">
            {tip.externalUrl && (
              <div className="mb-6">
                <a
                  href={tip.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#f7b8c8] px-4 py-2 text-sm font-bold text-[#3f2622] transition hover:bg-[#f29cb3]"
                >
                  <span>
                    Ler conteúdo completo em {tip.sourceName || "fonte externa"}
                  </span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            )}

            <h2 className="font-display mb-3 text-2xl text-[#3f2622]">
              Referências
            </h2>
            <ul className="list-disc space-y-2 pl-6 text-sm text-[#3f2622]/90">
              {tip.references.map((ref, idx) => (
                <li key={idx}>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#3f2622] underline decoration-[#c95c7c] underline-offset-4 transition hover:text-[#c95c7c]"
                  >
                    <span>{ref.label}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </section>
    </div>
  );
}
