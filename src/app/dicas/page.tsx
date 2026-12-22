import tipsData from "@/data/tips.json";
import { CareerTip } from "@/types/pinkhub";
import { TipCard } from "@/components/TipCard";

const tips = tipsData as CareerTip[];

/**
 * Lista de dicas e recomendações.
 *
 * @returns O conteúdo da página.
 */
export default function DicasPage() {
  return (
    <div className="bg-pinkhub-fluid">
      {/* Banner superior com borda arredondada de 45px */}
      <section className="px-4 py-6 sm:px-6">
        <div className="bg-newspaper-sheet mx-auto max-w-5xl rounded-[45px] border border-[#3f2622] px-8 py-8 sm:px-12">
          <h1 className="font-display text-3xl text-[#3f2622] sm:text-4xl">
            Ideias e ferramentas para o próximo passo!
          </h1>
          <p className="mt-2 text-base text-[#3f2622]/85">
            Conteúdos em formato de edição rápida para explorar desenvolvimento
            profissional com clareza e confiança.
          </p>
        </div>
      </section>

      <section className="px-4 py-8 pb-14 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tips.map((tip) => (
            <TipCard key={tip.id} tip={tip} />
          ))}
        </div>
      </section>
    </div>
  );
}
