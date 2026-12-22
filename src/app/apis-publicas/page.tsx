import { Notebook } from "@/components/Notebook";

/**
 * Página que lista as APIs de origem das vagas.
 *
 * @returns O conteúdo da página.
 */
export default function ApisPublicasPage() {
  const sources = [
    {
      name: "Remotive API",
      url: "https://remotive.com/api/remote-jobs",
      description:
        "Vagas remotas em tecnologia, design, produto e marketing com filtros por categoria.",
    },
    {
      name: "Arbeitnow API",
      url: "https://www.arbeitnow.com/api/job-board-api",
      description:
        "Feed público JSON sem necessidade de chave de API, com vagas remotas e híbridas.",
    },
    {
      name: "RemoteOK API",
      url: "https://remoteok.com/api",
      description:
        "Agregador público de oportunidades remotas internacionais em diversas áreas.",
    },
    {
      name: "Jobicy API",
      url: "https://jobicy.com/api/v2/remote-jobs",
      description:
        "API pública multi-área sem chave com vagas remotas em negócios, marketing, suporte e tecnologia.",
    },
  ];

  return (
    <section className="bg-pinkhub-notebook min-h-[70vh] px-4 py-10 sm:px-6 sm:py-14">
      <Notebook title="APIs Públicas">
        <p className="notebook-lines text-base sm:text-xl">
          O coletor em Python da PinkHub consulta APIs públicas abertas,
          normaliza os dados e prioriza oportunidades com foco em mulheres,
          diversidade, trabalho remoto e benefícios inclusivos.
        </p>

        <div className="mt-4 grid gap-3 sm:-ml-14 sm:grid-cols-2">
          {sources.map((src) => (
            <div key={src.name} className="crayon-box flex flex-col p-2 text-sm">
              <h2 className="font-bold">{src.name}</h2>
              <p>{src.description}</p>
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto pt-4 break-all text-[#c95c7c] hover:underline"
              >
                {src.url}
              </a>
            </div>
          ))}
        </div>

        <p className="notebook-lines mt-4 text-xs sm:text-sm">
          A PinkHub não tem vínculo oficial ou comercial com as plataformas
          listadas acima. Todas as vagas, marcas e links pertencem às suas
          respectivas fontes e empresas contratantes.
        </p>
      </Notebook>
    </section>
  );
}
