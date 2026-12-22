import { Clock, ExternalLink, Github } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Notebook } from "@/components/Notebook";

/**
 * Página de contato, com formulário e link para o repositório.
 *
 * @returns O conteúdo da página.
 */
export default function ContatoPage() {
  return (
    <section className="bg-pinkhub-notebook min-h-[70vh] px-4 py-10 text-[#3f2622] sm:px-6">
      <Notebook title="Contato e Suporte">
        <p className="notebook-lines text-base sm:text-lg">
          Encontrou algum problema técnico, tem uma sugestão ou quer enviar um
          feedback? Fale com a equipe da PinkHub pelo formulário abaixo ou abra
          um issue no GitHub.
        </p>
      </Notebook>

      <div className="mx-auto mt-6 grid max-w-6xl gap-6 lg:grid-cols-2">
        <div className="crayon-box-pink bg-[#f5f0e6] p-4">
          <h2 className="font-display text-3xl sm:text-4xl">Fale Conosco!</h2>
          <p className="text-sm">
            Preencha o formulário e nossa equipe irá lhe responder em breve.
          </p>
          <ContactForm />
        </div>

        <div className="crayon-box-pink flex flex-col bg-[#f5f0e6] p-4">
          <h2 className="font-display flex items-center justify-center gap-3 text-2xl sm:text-3xl">
            <Github aria-hidden="true" className="h-10 w-10 shrink-0" />
            Repositório no GitHub
          </h2>
          <p className="mt-4 text-sm">
            Acompanhe o código-fonte, reporte erros ou sugira melhorias
            diretamente nas Issues do nosso repositório aberto.
          </p>
          <a
            href="https://github.com/Annagdy/PinkHub/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="mx-auto mt-8 inline-flex items-center gap-3 rounded-xl bg-[#ffc7c7] px-5 py-2.5 text-xl font-bold transition hover:bg-[#f7b2c4]"
          >
            Abrir no GitHub
            <ExternalLink aria-hidden="true" className="h-6 w-6" />
          </a>

          <div className="mt-8 rounded-xl bg-[#3f2622] p-5 text-[#ffc7c7]">
            <h3 className="font-display text-2xl text-[#f7a8c0]">
              Desenvolvido por uma mulher!
            </h3>
            <p className="mt-3 text-sm">
              Projeto desenvolvido durante o hackathon Sisters Build — Edição
              Tech for Women, com foco em impacto social, diversidade e
              tecnologia para mulheres.
            </p>
            <p className="crayon-box mt-4 inline-flex items-center gap-2 px-2 py-1 font-bold">
              <Clock aria-hidden="true" className="h-5 w-5 shrink-0" />
              Respostas em até 48 horas úteis
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
