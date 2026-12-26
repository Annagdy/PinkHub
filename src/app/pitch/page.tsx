import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

/**
 * ID do vídeo no YouTube: o trecho depois de `v=` ou de `youtu.be/`.
 * Enquanto estiver vazio, a página mostra um aviso no lugar do player.
 */
const YOUTUBE_ID: string = "FxQApMhwH40";

export const metadata: Metadata = {
  title: "Pitch — PinkHub",
};

/**
 * Página do pitch, com o vídeo de apresentação do projeto.
 *
 * @returns A barra de navegação e o player do vídeo.
 */
export default function PitchPage() {
  return (
    <div>
      {/* Breadcrumb no mesmo padrão da página de vaga */}
      <div className="border-b border-[#3f2622]/15 bg-[#f7d8e1] px-4 py-2.5 sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center gap-2 text-xs font-semibold text-[#3f2622]">
          <Link href="/" className="inline-flex items-center gap-1 hover:underline">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#f29cb3]">
              <ChevronLeft className="h-3.5 w-3.5" />
            </span>
            <span>Início</span>
          </Link>
          <span>&gt;</span>
          <span>Pitch</span>
        </div>
      </div>

      <section className="bg-pinkhub-section min-h-[70vh] px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 border-b border-[#3f2622]/30 pb-4">
            <h1 className="font-display text-3xl text-[#3f2622] sm:text-4xl">
              Pitch
            </h1>
          </div>

          <div className="mx-auto max-w-4xl rounded-2xl border-2 border-[#f29cb3] bg-[#f5ece4] p-3 shadow-sm sm:p-5">
            <div className="aspect-video w-full overflow-hidden rounded-xl bg-[#fce7ec]">
              {YOUTUBE_ID ? (
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}`}
                  title="Vídeo de pitch da PinkHub"
                  allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <div className="font-display flex h-full items-center justify-center p-6 text-xl text-[#3f2622]">
                  Vídeo em breve
                </div>
              )}
            </div>

            {YOUTUBE_ID && (
              <div className="mt-4 flex justify-end">
                <a
                  href={`https://www.youtube.com/watch?v=${YOUTUBE_ID}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-[#f7b8c8] px-4 py-1.5 text-sm font-semibold text-[#3f2622] transition hover:bg-[#f29cb3]"
                >
                  Assistir no YouTube
                </a>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
