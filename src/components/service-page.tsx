import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { SiteLayout } from "@/components/site-layout";
import { type Service, services, servicePath, SITE_URL } from "@/lib/site-content";

export function ServicePage({ service }: { service: Service }) {
  const url = new URL(servicePath(service), SITE_URL).href;
  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Service",
                "@id": url + "#service",
                name: service.title,
                description: service.description,
                url,
                provider: {
                  "@type": "Organization",
                  "@id": SITE_URL + "#organization",
                  name: "Santa Gestão",
                  url: SITE_URL,
                },
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Início", item: SITE_URL },
                  { "@type": "ListItem", position: 2, name: service.title, item: url },
                ],
              },
            ],
          }),
        }}
      />
      <section className="bg-hero py-16 text-primary-foreground sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <a
            href="/#servicos"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-accent"
          >
            <ArrowLeft aria-hidden="true" className="size-4" /> Todos os serviços
          </a>
          <h1 className="mt-5 max-w-4xl text-4xl leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {service.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/90">
            {service.description}
          </p>
          <a
            href="/#contato"
            className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-lg bg-accent px-6 py-3 font-bold text-accent-foreground hover:brightness-110"
          >
            Solicite uma consultoria <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl sm:text-4xl">Como podemos ajudar</h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {service.intro}
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {service.topics.map(([title, description]) => (
              <article key={title} className="rounded-2xl border border-border bg-card p-6">
                <CheckCircle2 aria-hidden="true" className="size-7 text-primary" />
                <h3 className="mt-5 text-2xl">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 rounded-2xl bg-secondary p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl">Converse com a Santa Gestão</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
              Conte o contexto e as necessidades da sua empresa para conversar sobre a consultoria
              ou capacitação mais adequada.
            </p>
            <a
              href="/#contato"
              className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-lg bg-primary px-5 py-3 font-bold text-primary-foreground"
            >
              Entrar em contato <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      </section>
      <section className="border-t border-border py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl">Outras soluções</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {services
              .filter((item) => item.slug !== service.slug)
              .map((item) => (
                <a
                  key={item.slug}
                  href={servicePath(item)}
                  className="service-card flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-5 font-bold text-primary"
                >
                  {item.title}
                  <ArrowRight aria-hidden="true" className="size-5 shrink-0" />
                </a>
              ))}
          </div>
          <a
            href="/conteudos/"
            className="mt-6 inline-flex items-center gap-2 font-bold text-primary underline decoration-accent underline-offset-4"
          >
            Leia nossos conteúdos <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </section>
    </SiteLayout>
  );
}
