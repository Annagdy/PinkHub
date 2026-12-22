import { Notebook } from "@/components/Notebook";

const dados = [
  {
    title: "Nome de usuário:",
    text: "utilizado para identificar sua conta na plataforma.",
  },
  {
    title: "E-mail:",
    text: "utilizado para autenticação (login) e eventuais comunicações relacionadas ao acesso da sua conta.",
  },
  {
    title: "Senha:",
    text: "utilizada exclusivamente para proteger o seu acesso (armazenada de forma segura/criptografada).",
  },
];

/**
 * Página da Política de Privacidade.
 *
 * @returns O conteúdo da página.
 */
export default function PrivacidadePage() {
  return (
    <section className="bg-pinkhub-notebook min-h-[70vh] px-4 pt-3 pb-10 sm:px-6">
      <p className="bg-newspaper-sheet mx-auto max-w-6xl rounded-xl border border-[#3f2622] px-5 py-7 text-base text-[#3f2622] sm:text-lg">
        A PinkHub leva a sua privacidade a sério. Esta política explica de forma
        simples e transparente quais informações coletamos, por que as
        utilizamos e quais são os seus direitos.
      </p>

      <div className="mt-8">
        <Notebook title="Política de Privacidade">
          <div className="notebook-lines text-base sm:text-lg">
            <p>
              Como a PinkHub é um agregador de vagas (e não coleta currículos
              diretamente neste início), queremos que você fique tranquila sobre
              seus dados e saiba que seguimos a{" "}
              <strong>LGPD (Lei Geral de Proteção de Dados)</strong>.
            </p>
            <p className="mt-[var(--linha)]">
              Para oferecer uma experiência personalizada sem exigir informações
              desnecessárias, a PinkHub coleta apenas os dados estritamente
              essenciais para a criação e o gerenciamento do seu perfil:
            </p>
            <ul className="list-disc pl-7">
              {dados.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong> {item.text}
                </li>
              ))}
            </ul>
            <p>
              Essas informações são usadas exclusivamente para manter seu perfil
              ativo e separar, de forma individual e segura, as vagas salvas por
              cada usuária. Não solicitamos currículos, documentos pessoais
              (como CPF ou RG), endereço, dados financeiros ou histórico
              profissional, e não vendemos, alugamos ou compartilhamos seus
              dados de cadastro com terceiros.
            </p>
          </div>

          <div className="mt-6 grid items-center gap-4 sm:-ml-12 sm:grid-cols-2 sm:gap-12 sm:pr-6">
            <p className="crayon-box p-2 text-center text-sm">
              <strong>Links externos:</strong> Ao clicar em
              “Candidatar-se”, a usuária é redirecionada para o site da empresa
              ou da plataforma de origem (Remotive, Arbeitnow, RemoteOK, Jobicy
              etc.), que possui sua própria política de privacidade.
            </p>
            <p className="crayon-box p-2 text-center text-sm">
              <strong>Natureza informativa e gratuita:</strong> A PinkHub não
              vende dados pessoais e não envia spam.
            </p>
          </div>
        </Notebook>
      </div>
    </section>
  );
}
