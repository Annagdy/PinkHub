"use client";

import React from "react";

const CONTACT_EMAIL = "contato@pinkhub.com.br";
const ASSUNTOS = ["Problema técnico", "Sugestão", "Feedback", "Outro"];

const fieldClass =
  "crayon-box mt-0.5 block w-full bg-transparent px-2 py-1 text-sm font-normal [font-family:var(--font-body)] focus:bg-white focus:outline-none";

// O site é exportado como estático (sem servidor), então o formulário
// abre o aplicativo de e-mail da usuária com a mensagem preenchida.
/**
 * Formulário de contato. O envio abre o aplicativo de e-mail da usuária.
 *
 * @returns O formulário.
 */
export function ContactForm() {
  /**
   * Monta o link `mailto:` com os campos preenchidos e o abre.
   *
   * @param e - Evento de envio do formulário.
   */
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = `[PinkHub] ${data.get("assunto")}`;
    const body = `${data.get("mensagem")}\n\nNome: ${data.get("nome")}\nE-mail para retorno: ${data.get("email")}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={handleSubmit} className="font-display mt-4 space-y-3">
      <label className="block">
        Nome
        <input name="nome" required autoComplete="name" className={fieldClass} />
      </label>
      <label className="block">
        E-mail para retorno
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          className={fieldClass}
        />
      </label>
      <label className="block">
        Assunto
        <select name="assunto" required defaultValue="" className={fieldClass}>
          <option value="" disabled />
          {ASSUNTOS.map((assunto) => (
            <option key={assunto}>{assunto}</option>
          ))}
        </select>
      </label>
      <label className="block">
        Mensagem
        <textarea name="mensagem" required rows={4} className={fieldClass} />
      </label>
      <button
        type="submit"
        className="cursor-pointer rounded-xl bg-[#ffc7c7] px-5 py-2 text-base transition hover:bg-[#f7b2c4]"
      >
        Enviar mensagem
      </button>
      <p className="text-xs [font-family:var(--font-body)]">
        O envio é concluído no seu aplicativo de e-mail.
      </p>
    </form>
  );
}
