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
    <section className="bg-pinkhub-section min-h-[70vh] px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-4xl rounded-2xl bg-[#f5ece4] p-6 shadow-sm sm:p-10">
        <h1 className="font-display text-3xl text-[#3f2622]">APIs Públicas</h1>
        <p className="mt-2 text-sm leading-relaxed text-[#3f2622]/85">
          O coletor em Python da PinkHub consulta APIs públicas abertas,
          normaliza os dados e prioriza oportunidades com foco em mulheres,
          diversidade, trabalho remoto e benefícios inclusivos.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {sources.map((src) => (
            <div
              key={src.name}
              className="rounded-xl border border-[#3f2622]/20 bg-white p-4"
            >
              <h2 className="font-display text-lg text-[#3f2622]">
                {src.name}
              </h2>
              <p className="mt-1 text-xs text-[#3f2622]/80">
                {src.description}
              </p>
              <p className="mt-2 truncate font-mono text-[11px] text-[#c95c7c]">
                {src.url}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
