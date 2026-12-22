import Link from "next/link";
import { CareerTip } from "@/types/pinkhub";

/**
 * Cartão em estilo de jornal que leva ao detalhe da dica.
 *
 * @param props - Propriedades do componente.
 * @param props.tip - Dica exibida.
 * @returns O cartão clicável.
 */
export function TipCard({ tip }: { tip: CareerTip }) {
  return (
    <Link href={`/dicas/${tip.id}`} className="group relative block">
      {/* Folha de jornal de fundo (visível no hover, conforme design) */}
      <div
        aria-hidden="true"
        className="bg-newspaper-sheet pointer-events-none absolute inset-0 border border-[#3f2622]/15 opacity-0 transition duration-200 group-hover:opacity-100"
      >
        <span className="font-display block px-4 pt-2.5 text-xs text-[#3f2622]/60">
          {tip.area}
        </span>
      </div>

      {/* Folha de jornal principal */}
      <article className="bg-newspaper-sheet relative flex h-full flex-col justify-between border border-[#3f2622]/15 p-5 transition duration-200 group-hover:translate-x-1 group-hover:translate-y-0.5 group-hover:rotate-[2deg] group-hover:shadow-lg">
        <div>
          <span className="font-display block text-xs text-[#3f2622]">
            {tip.area}
          </span>

          <h3 className="font-display mt-0.5 border-b border-[#3f2622]/45 pb-2.5 text-center text-2xl leading-snug text-[#3f2622]">
            {tip.title}
          </h3>

          <p className="mt-3 line-clamp-5 text-sm leading-relaxed text-[#3f2622]/90">
            {tip.summary}
          </p>
        </div>

        <span className="mt-4 text-right text-xs font-bold text-[#3f2622]/75">
          Ler edição →
        </span>
      </article>
    </Link>
  );
}
