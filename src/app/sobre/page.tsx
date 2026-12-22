import { Notebook } from "@/components/Notebook";

const destaques = [
  {
    title: "Curadoria automatizada:",
    text: "Nosso coletor em Python busca, limpa e padroniza vagas diariamente.",
  },
  {
    title: "Foco em inclusão:",
    text: "Priorizamos oportunidades com cultura diversa, flexibilidade e benefícios inclusivos.",
  },
  {
    title: "Acesso gratuito e direto:",
    text: "Sem cadastro obrigatório para navegar — você vê a vaga e se candidata diretamente na fonte original.",
  },
];

/**
 * Página "Sobre a PinkHub".
 *
 * @returns O conteúdo da página.
 */
export default function SobrePage() {
  return (
    <section className="bg-pinkhub-notebook min-h-[70vh] px-4 py-10 sm:px-6 sm:py-14">
      <Notebook
        title={
          <>
            Sobre a Pink<span className="font-normal [font-family:var(--font-body)]">Hub</span>
          </>
        }
      >
        <div className="notebook-lines text-base sm:text-xl">
          <p>
            A <strong>PinkHub</strong> é uma plataforma agregadora de vagas
            criada para conectar mulheres a oportunidades de trabalho mais
            justas, flexíveis e inclusivas. Acreditamos que encontrar um
            ambiente seguro e que valorize o talento feminino não deveria exigir
            horas de garimpo em dezenas de sites diferentes.
          </p>
          <p>
            Por isso, reunimos oportunidades de fontes públicas e confiáveis em
            um só lugar, destacando vagas afirmativas.
          </p>
        </div>

        <div className="mt-6 grid gap-3 sm:-ml-16 sm:grid-cols-3">
          {destaques.map((item) => (
            <div
              key={item.title}
              className="crayon-box flex flex-col justify-center p-2 text-center text-sm"
            >
              <h2 className="font-bold">{item.title}</h2>
              <p>{item.text}</p>
            </div>
          ))}
        </div>

        <p className="notebook-lines mt-4 text-xs sm:text-sm">
          Projeto desenvolvido durante o hackathon Sisters Build — Edição Tech
          for Women, com foco em impacto social, diversidade e tecnologia para
          mulheres.
        </p>
      </Notebook>
    </section>
  );
}
