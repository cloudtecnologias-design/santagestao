import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/site-layout";
import { articles, pageHead, servicePath } from "@/lib/site-content";

export const Route = createFileRoute("/conteudos")({
  head: () =>
    pageHead(
      "Conteúdos sobre custos, preços e gestão",
      "Artigos da Santa Gestão sobre custos empresariais, formação de preços, redução de perdas, controladoria e consultoria.",
      "/conteudos/",
    ),
  component: Contents,
});

function Contents() {
  return (
    <SiteLayout>
      <section className="bg-hero py-16 text-primary-foreground sm:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <a
            href="/#conteudos"
            className="inline-flex min-h-11 items-center gap-2 font-bold text-accent"
          >
            <ArrowLeft aria-hidden="true" className="size-4" /> Voltar ao início
          </a>
          <h1 className="mt-4 text-4xl leading-tight sm:text-6xl">
            Conteúdos sobre gestão empresarial
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-primary-foreground/90">
            Informações práticas para entender melhor os custos, os preços e os resultados da sua
            empresa.
          </p>
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[0.8fr_2fr]">
          <nav
            aria-label="Índice de conteúdos"
            className="self-start rounded-2xl border border-border bg-card p-6 lg:sticky lg:top-24"
          >
            <h2 className="text-2xl">Assuntos</h2>
            <ul className="mt-4 space-y-4">
              {articles.map((article) => (
                <li key={article.id}>
                  <a
                    href={`#${article.id}`}
                    className="font-semibold text-primary underline decoration-accent underline-offset-4"
                  >
                    {article.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-8">
            {articles.map((article) => (
              <article
                id={article.id}
                key={article.id}
                className="rounded-2xl border border-border bg-card p-6 sm:p-8"
              >
                <h2 className="text-3xl leading-tight">{article.title}</h2>
                {article.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-4 leading-relaxed text-muted-foreground">
                    {paragraph}
                  </p>
                ))}
                <a
                  href={servicePath(article.service)}
                  className="mt-6 inline-flex items-center gap-2 font-bold text-primary underline decoration-accent underline-offset-4"
                >
                  Saiba mais sobre {article.service.title.toLowerCase()}{" "}
                  <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
