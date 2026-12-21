import { type FormEvent } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { CONTACT_EMAIL, services } from "@/lib/site-content";

export function ContactForm() {
  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const service = String(data.get("service") ?? "");
    const message = String(data.get("message") ?? "").trim();
    const body = `Nome: ${name}\nE-mail: ${email}\nEmpresa: ${company || "Não informada"}\nInteresse: ${service}\n\n${message}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Contato pelo site — " + service)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section id="contato" className="bg-secondary py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <p className="eyebrow">Fale conosco</p>
          <h2 className="mt-3 text-4xl leading-tight sm:text-5xl">
            Vamos conversar sobre a sua empresa?
          </h2>
          <p className="mt-5 max-w-lg leading-relaxed text-muted-foreground">
            Conte quais são os desafios da sua empresa em gestão de custos, formação de preços ou
            treinamento de equipes.
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-7 inline-flex max-w-full items-center gap-3 break-all font-bold text-primary underline decoration-accent underline-offset-4"
          >
            <Mail className="size-5 shrink-0" aria-hidden="true" />
            {CONTACT_EMAIL}
          </a>
          <div
            id="privacidade"
            className="mt-8 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground"
          >
            <h3 className="font-sans font-bold text-foreground">Privacidade e contato</h3>
            <p className="mt-2">
              O formulário prepara uma mensagem no seu aplicativo de e-mail; os campos não são
              enviados automaticamente ao site. Envie apenas as informações necessárias para o
              atendimento. Para dúvidas sobre o uso das informações enviadas, utilize o e-mail
              acima.
            </p>
          </div>
        </div>
        <form
          action={`mailto:${CONTACT_EMAIL}`}
          method="post"
          encType="text/plain"
          onSubmit={prepareEmail}
          className="grid gap-4 rounded-2xl border border-border bg-card p-5 shadow-lg sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="contact-label">
              <span>
                Nome <span className="text-muted-foreground">(obrigatório)</span>
              </span>
              <input
                name="name"
                autoComplete="name"
                required
                maxLength={120}
                className="contact-field"
              />
            </label>
            <label className="contact-label">
              Empresa
              <input
                name="company"
                autoComplete="organization"
                maxLength={120}
                className="contact-field"
              />
            </label>
          </div>
          <label className="contact-label">
            <span>
              E-mail <span className="text-muted-foreground">(obrigatório)</span>
            </span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={180}
              className="contact-field"
            />
          </label>
          <label className="contact-label">
            Assunto
            <select name="service" className="contact-field">
              {services.map((service) => (
                <option key={service.slug}>{service.title}</option>
              ))}
              <option>Outro assunto</option>
            </select>
          </label>
          <label className="contact-label">
            <span>
              Mensagem <span className="text-muted-foreground">(obrigatório)</span>
            </span>
            <textarea
              name="message"
              required
              rows={4}
              maxLength={900}
              className="contact-field resize-y"
              placeholder="Como podemos ajudar?"
            />
          </label>
          <button
            type="submit"
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 font-bold text-primary-foreground transition hover:bg-primary/90"
          >
            Preparar mensagem por e-mail <ArrowUpRight aria-hidden="true" className="size-4" />
          </button>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Seu aplicativo de e-mail será aberto para você revisar e enviar a mensagem. Se não
            abrir, use o endereço de contato ao lado.
          </p>
        </form>
      </div>
    </section>
  );
}
