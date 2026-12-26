import Link from "next/link";

/**
 * Rodapé com os links de navegação e institucionais.
 *
 * @returns O rodapé.
 */
export function Footer() {
  return (
    <footer className="border-t border-[#3f2622]/25 bg-[#f5f0e6] text-[#3f2622]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div className="space-y-3">
          <Link href="/" className="flex items-center gap-2">
            <img
              src="/images/logo.svg"
              alt="Logo PinkHub"
              className="h-8 w-8 rounded-full"
            />
            <span className="text-xl font-bold">
              <span className="font-display">Pink</span>
              <span className="font-normal">Hub</span>
            </span>
          </Link>
          <p className="text-sm leading-relaxed text-[#3f2622]/85">
            Um espaço para descobrir oportunidades e escolher os próximos passos
            da sua carreira.
          </p>
        </div>

        <div>
          <h3 className="font-display mb-3 text-base">Explorar</h3>
          <ul className="space-y-1.5 text-sm">
            <li>
              <Link href="/vagas" className="hover:underline">
                Vagas
              </Link>
            </li>
            <li>
              <Link href="/dicas" className="hover:underline">
                Dicas e Recomendações
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display mb-3 text-base">Institucional</h3>
          <ul className="space-y-1.5 text-sm">
            <li>
              <Link href="/sobre" className="hover:underline">
                Sobre
              </Link>
            </li>
            <li>
              <Link href="/pitch" className="hover:underline">
                Pitch do Projeto
              </Link>
            </li>
            <li>
              <Link href="/privacidade" className="hover:underline">
                Política de Privacidade
              </Link>
            </li>
            <li>
              <Link href="/apis-publicas" className="hover:underline">
                APIs Públicas
              </Link>
            </li>
            <li>
              <Link href="/contato" className="hover:underline">
                Contato e Suporte
              </Link>
            </li>
          </ul>
        </div>

        <div className="flex items-start">
          <p className="text-xs leading-relaxed text-[#3f2622]/80">
            Informações e demais dados sobre as vagas coletadas das APIs
            públicas disponíveis. Para mais informações acesse a seção de{" "}
            <Link
              href="/apis-publicas"
              className="font-semibold text-[#c95c7c] underline"
            >
              APIs Públicas
            </Link>
            .
          </p>
        </div>
      </div>

      <div className="border-t border-[#3f2622]/20 py-3">
        <div className="mx-auto max-w-6xl px-4 text-xs text-[#3f2622]/75 sm:px-6">
          © PinkHub · Todos os direitos reservados
        </div>
      </div>
    </footer>
  );
}
