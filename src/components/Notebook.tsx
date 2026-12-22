/**
 * Folha de caderno com espiral, usada nas páginas institucionais.
 *
 * @param props - Propriedades do componente.
 * @param props.title - Título principal da página.
 * @param props.children - Conteúdo da folha.
 * @returns O caderno com título e conteúdo.
 */
export function Notebook({
  title,
  children,
}: {
  title: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="relative mx-auto max-w-[49rem] pl-7 text-[#3f2622] sm:pl-11">
      <div
        aria-hidden="true"
        className="notebook-spiral absolute top-3 bottom-0 left-0 z-10 w-12 sm:w-20"
      />
      <div className="notebook-paper relative py-8 pr-4 pl-8 sm:pr-4 sm:pl-24">
        <div className="mb-3 flex items-center gap-3">
          <img
            src="/images/caderno/coracao.png"
            alt=""
            className="h-12 w-12 shrink-0 sm:h-[4.25rem] sm:w-[4.25rem]"
          />
          <h1 className="font-display flex-1 text-center text-3xl sm:text-[2.6rem] sm:leading-tight">
            {title}
          </h1>
        </div>
        {children}
      </div>
    </div>
  );
}
