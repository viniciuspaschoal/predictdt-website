"use client";

import type { FormEvent, MouseEvent } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { contactEmail, whatsappNumber, whatsappUrl } from "@/lib/contact";

export function FinalCta() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const name = String(form.get("nome") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const company = String(form.get("empresa") ?? "").trim();
    const message = String(form.get("mensagem") ?? "").trim();

    const subject = encodeURIComponent(`Solicitação de demonstração — ${company || name}`);
    const body = encodeURIComponent(
      `Nome: ${name}\nE-mail: ${email}\nEmpresa: ${company}\n\nMensagem:\n${message}`,
    );

    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  };

  const handleWhatsAppClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const form = event.currentTarget.closest("form");
    if (!form || !form.reportValidity()) return;

    const values = new FormData(form);
    const name = String(values.get("nome") ?? "").trim();
    const email = String(values.get("email") ?? "").trim();
    const company = String(values.get("empresa") ?? "").trim();
    const message = String(values.get("mensagem") ?? "").trim();
    const text = encodeURIComponent(
      `Nome: ${name}\nE-mail: ${email}\nEmpresa: ${company}\n\nMensagem:\n${message}`,
    );

    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="final-cta" id="contato">
      <div className="final-cta__inner">
        <div className="final-cta__copy">
          <h2>
            <span>Veja antes.</span>
            <span>Entenda antes.</span>
            <em>Aja antes.</em>
          </h2>
          <p>
            Leve contexto para a manutenção, antecipe decisões e entenda o que acontece com seus ativos antes que a operação pare.
          </p>

          <div className="final-cta__contact">
            <span>CONTATO COMERCIAL</span>
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form__header">
            <h3>Solicite uma demonstração</h3>
            <p>Conte brevemente sobre sua operação. Retornaremos com uma conversa objetiva.</p>
          </div>

          <div className="contact-form__fields">
            <label>
              <span>Nome</span>
              <input name="nome" type="text" autoComplete="name" placeholder="Seu nome" maxLength={80} required />
            </label>
            <label>
              <span>E-mail</span>
              <input name="email" type="email" autoComplete="email" placeholder="voce@empresa.com" maxLength={254} required />
            </label>
            <label className="contact-form__field--wide">
              <span>Empresa</span>
              <input name="empresa" type="text" autoComplete="organization" placeholder="Nome da empresa" maxLength={120} required />
            </label>
            <label className="contact-form__field--wide">
              <span>Mensagem</span>
              <textarea name="mensagem" rows={4} placeholder="Quais ativos ou processos você quer monitorar?" maxLength={1200} required />
            </label>
          </div>

          <div className="contact-form__actions">
            <button type="submit">
              Solicitar demonstração
              <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />
            </button>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" onClick={handleWhatsAppClick}>
              <MessageCircle size={17} strokeWidth={1.8} aria-hidden="true" />
              Falar no WhatsApp
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}
