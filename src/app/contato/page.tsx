export default function ContatoPage() {
  return (
    <section className="bg-pinkhub-section min-h-[70vh] px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl space-y-4 rounded-2xl bg-[#f5ece4] p-6 shadow-sm sm:p-10">
        <h1 className="font-display text-3xl text-[#3f2622]">
          Contato e Suporte
        </h1>
        <p className="text-sm leading-relaxed text-[#3f2622]/90">
          Tem sugestões de APIs públicas, comunidades ou melhorias para a
          PinkHub? Envie uma mensagem para{" "}
          <span className="font-bold">contato@pinkhub.com.br</span>.
        </p>
      </div>
    </section>
  );
}
