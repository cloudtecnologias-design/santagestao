import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, BarChart3, Calculator, GraduationCap, BriefcaseBusiness, CheckCircle2 } from "lucide-react";
import { SiteLayout } from "@/components/site-layout";
import { ContactForm } from "@/components/contact-form";
import { articles, services, servicePath } from "@/lib/site-content";
import logoAsset from "@/assets/santa-gestao-logo.jpg.asset.json";
import portraitAsset from "@/assets/eni-bitencourt.jpg.asset.json";

const SITE_URL = "https://santagestao.com.br/";
const PAGE_TITLE = "Consultoria em Gestão de Custos e Formação de Preços | Santa Gestão";
const DESC = "Consultoria empresarial e treinamento in company em gestão de custos, formação de preços e controladoria para empresas. Conheça a Santa Gestão.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: DESC },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:site_name", content: "Santa Gestão" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:image", content: `${SITE_URL}images/topoNome.jpg` },
      { property: "og:image:alt", content: "Logotipo Santa Gestão" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: `${SITE_URL}images/topoNome.jpg` },
    ],
    links: [
      { rel: "canonical", href: SITE_URL },
    ],
  }),
  component: Index,
});

const faq = [
  [
    "O que é a Santa Gestão?",
    "A Santa Gestão atua com consultoria empresarial e treinamento in company em formação e gestão de custos, com foco na autonomia das equipes e nos resultados das empresas."
  ],
  [
    "Como a gestão de custos ajuda na formação do preço de venda?",
    "Conhecer os custos permite analisar a viabilidade dos preços de venda, identificar perdas e avaliar os resultados da empresa."
  ],
  [
    "Para quem é indicado o treinamento em gestão de custos?",
    "Para empresas que desejam capacitar suas equipes para calcular, analisar e gerenciar custos e melhorar seus processos internos."
  ],
  [
    "Quem é Eni Bitencourt dos Santos?",
    "É economista formada em 1985, consultora empresarial com experiência em controladoria, administração financeira e treinamento de equipes de custos."
  ],
  [
    "Como contratar a consultoria da Santa Gestão?",
    "Entre em contato pelo e-mail eni@santagestao.com.br para conversar sobre as necessidades da empresa e o treinamento."
  ]
];

const serviceIcons = [BarChart3, Calculator, GraduationCap, BriefcaseBusiness];

export function Index() {
  const [heroImageAttempt, setHeroImageAttempt] = useState(0);
  const [portraitImageAttempt, setPortraitImageAttempt] = useState(0);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": `${SITE_URL}#organization`,
                name: "Santa Gestão",
                url: SITE_URL,
                description: DESC,
                email: "eni@santagestao.com.br",
                logo: `${SITE_URL}images/topoNome.jpg`,
                founder: {
                  "@type": "Person",
                  name: "Eni Bitencourt dos Santos",
                  "@id": `${SITE_URL}#eni`,
                  jobTitle: "Economista e Consultora Empresarial",
                },
                hasOfferCatalog: { "@id": `${SITE_URL}#servicos` },
                knowsAbout: [
                  "Gestão de custos",
                  "Formação de preços",
                  "Controladoria",
                  "Consultoria empresarial",
                  "Treinamento de equipes",
                  "Gestão financeira",
                ],
              },
              {
                "@type": "WebSite",
                "@id": `${SITE_URL}#website`,
                name: "Santa Gestão",
                url: SITE_URL,
                inLanguage: "pt-BR",
                publisher: { "@id": `${SITE_URL}#organization` },
              },
              {
                "@type": "WebPage",
                "@id": `${SITE_URL}#webpage`,
                url: SITE_URL,
                name: PAGE_TITLE,
                description: DESC,
                inLanguage: "pt-BR",
                isPartOf: { "@id": `${SITE_URL}#website` },
                about: { "@id": `${SITE_URL}#organization` },
              },
              {
                "@type": "OfferCatalog",
                "@id": `${SITE_URL}#servicos`,
                name: "Consultoria e treinamento empresarial",
                itemListElement: services.map(service => ({
                  "@type": "Offer",
                  itemOffered: { "@type": "Service", name: service.title, description: service.description, provider: { "@id": `${SITE_URL}#organization` }, url: new URL(servicePath(service), SITE_URL).href },
                })),
              },
              {
                "@type": "FAQPage",
                "@id": `${SITE_URL}#perguntas-frequentes`,
                inLanguage: "pt-BR",
                mainEntity: faq.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
              },
            ],
          }),
        }}
      />
    <SiteLayout home>
      <section id="inicio" className="bg-hero relative flex min-h-[clamp(34rem,78svh,52rem)] items-center text-primary-foreground">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-6 py-14 sm:py-20 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div>
            <p className="eyebrow">Consultoria empresarial</p>
            <h1 className="mt-4 text-[clamp(2.6rem,5.4vw,4.75rem)] leading-[1.08] tracking-tight">Transforme a gestão de custos em <span className="text-accent">melhores resultados.</span></h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-primary-foreground/90 sm:text-lg">Consultoria empresarial e treinamento in company em gestão de custos, formação de preços e controladoria. Desenvolva a autonomia da sua equipe para tomar decisões com mais clareza.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#contato" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 font-bold text-accent-foreground transition hover:brightness-110">Solicite uma consultoria <ArrowRight aria-hidden="true" className="size-5" /></a>
              <a href="#servicos" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-primary-foreground/40 px-6 py-3 font-bold transition hover:border-accent hover:text-accent">Conheça nossos serviços</a>
            </div>
          </div>
          {heroImageAttempt >= 2 ? (
            <div role="img" aria-label="Santa Gestão" className="flex aspect-[264/146] w-full max-w-lg flex-col items-center justify-center rounded-lg border border-accent/40 bg-gradient-to-br from-primary via-primary to-primary/80 p-8 text-center shadow-2xl ring-1 ring-accent/30">
              <span className="font-display text-4xl tracking-wide text-primary-foreground sm:text-5xl">Santa <span className="text-accent">Gestão</span></span>
              <span className="mt-4 max-w-xs text-sm text-primary-foreground/75">Consultoria empresarial e gestão de custos</span>
            </div>
          ) : (
            <img src={heroImageAttempt === 0 ? "/images/topoNome.jpg" : logoAsset.url} width={264} height={146} alt="Santa Gestão — consultoria empresarial e treinamento em gestão de custos" onError={() => setHeroImageAttempt(attempt => attempt + 1)} fetchPriority="high" decoding="async" className="mx-auto h-auto w-full max-w-lg rounded-xl shadow-2xl ring-1 ring-accent/30" />
          )}
        </div>
      </section>

      <section id="servicos" className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="eyebrow">Nossos serviços</p>
            <h2 className="mt-3 text-4xl leading-tight sm:text-5xl">Soluções para uma gestão mais consciente</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">Informações confiáveis, processos claros e equipes preparadas para acompanhar os resultados da empresa.</p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {services.map((service, index) => {
              const Icon = serviceIcons[index] ?? BriefcaseBusiness;
              return (
                <a key={service.slug} href={servicePath(service)} className="service-card group flex flex-col rounded-2xl border border-border bg-card p-6 sm:p-8">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary"><Icon aria-hidden="true" className="size-6" /></span>
                  <h3 className="mt-6 text-2xl text-foreground sm:text-3xl">{service.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{service.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-bold text-primary">Saiba mais <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" /></span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section id="sobre" className="bg-secondary/50 py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[0.85fr_1.25fr] lg:gap-16">
          <div className="mx-auto w-full max-w-sm md:sticky md:top-24 md:self-start">
            {portraitImageAttempt >= 2 ? (
              <div role="img" aria-label="Eni Bitencourt dos Santos" className="flex aspect-[4/5] w-full items-center justify-center rounded-lg bg-secondary shadow-xl">
                <span className="font-display text-7xl text-primary">EB</span>
              </div>
            ) : (
              <img src={portraitImageAttempt === 0 ? "/images/eni-foto.jpg" : portraitAsset.url} width={731} height={1024} alt="Eni Bitencourt dos Santos" onError={() => setPortraitImageAttempt(attempt => attempt + 1)} loading="lazy" decoding="async" className="h-auto w-full rounded-2xl object-cover shadow-xl" />
            )}
            <p className="mt-6 font-display text-2xl">Eni Bitencourt dos Santos</p>
            <p className="mt-2 text-sm text-muted-foreground">Economista, Consultora Empresarial com foco nos Resultados Pretendidos, pesquisadora de terapias alternativas e saúde há mais de 30 anos.</p>
          </div>
          <div className="space-y-5 leading-relaxed text-muted-foreground">
            <p className="eyebrow">Sobre nós</p>
            <h2 className="text-4xl text-foreground md:text-5xl">Experiência que se transforma em conhecimento</h2>
            <p className="text-lg text-foreground">Eni Bitencourt dos Santos é economista e consultora empresarial, com uma trajetória dedicada à compreensão das empresas e à capacitação de equipes.</p>
            <ul className="grid gap-3 rounded-xl border border-border bg-card p-5 text-foreground">
              {["Formada em Ciências Econômicas em 1985", "Especialização em Gestão Empresarial, Controladoria e Administração Financeira", "11 anos de atuação em uma empresa, com experiência em controladoria e gerência"].map(point => (
                <li key={point} className="flex items-start gap-3"><CheckCircle2 aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />{point}</li>
              ))}
            </ul>
            <details className="rounded-xl border border-border bg-card p-5 sm:p-6">
              <summary className="cursor-pointer font-bold text-primary">Leia a trajetória completa</summary>
              <div className="mt-5 space-y-5">
            <p>Fundou o <a className="text-primary underline decoration-accent" href="https://centroquantec.com.br/">Centro Quantec</a> em 27 de Junho de 2013 para cuidar das pessoas por entender que elas são as responsáveis por todos os resultados.</p>
            <blockquote className="border-l-4 border-accent bg-secondary p-6 font-display text-xl italic text-foreground">“Promover a felicidade e a saúde é também promover a Prosperidade Individual e Coletiva.” <span className="mt-2 block text-sm not-italic text-muted-foreground">— Eni Bitencourt dos Santos</span></blockquote>
            <p>Cuida dos ambientes pois eles influenciam diretamente no bem-estar, portanto nos Resultados.</p>
            <p>Para harmonizar esse Universo complexo onde tudo interfere em tudo conta com as Consagradas Práticas de Radiestesia Clínica combinadas com as Técnicas da Geobiologia e de Modernos Métodos de Tratamento e Harmonização através do QUANTEC.</p>
            <p>Todos os trabalhos que realiza podem ser presenciais ou à distância.</p>
            <p>Vou contar um pouco da minha trajetória profissional, por considerar importante essa apresentação inicial.</p>
            <p>Sou formada em Economia, mas antes fiz o curso técnico de contabilidade, o que me deu uma boa noção de balanço de empresa. Eu via o resultado de empresa lendo os números do balanço e dos balancetes. Era tão claro o que eu lia, porém percebi incoerências e compreendi que muitas empresas não colocavam os números reais, por uma série de fatores. Isso me levou a investigar as razões da verdade não ser retratada e obtive respostas do tipo, isso é decorrência dos períodos inflacionários, que jogavam os números para baixo e para cima sem nenhuma coerência, e por aí a fora.</p>
            <p>Ao formar em Ciências Econômicas em 1985, cheguei à conclusão de que estava pronta para iniciar a minha fase autodidata. As dúvidas eram inúmeras e sabia da existência de uma boa literatura especializada que me ajudou muito, assim como vi minhas perspectivas mudarem ao fazer um curso preparatório para o concurso de auditora fiscal da Receita Federal. Frequentei durante três anos, aos finais de semana, estudei com ótimos professores e aprendi muito sobre contabilidade avançada, economia, comércio exterior, matemática financeira, estatística, tributação, custos e várias áreas do Direito.</p>
            <p>Esses estudos foram a base da minha carreira, agregando o conhecimento para enxergar uma empresa como um grande sistema e seus subsistemas.</p>
            <p>Atuei em várias empresas na área contábil e, inclusive, num grupo empresarial. Em meados da década de 90, me aproximei de uma empresa de Recursos Humanos e trabalhei ali com o objetivo principal de encontrar dentro da carteira de clientes uma empresa que fosse desafiadora para mim, onde pudesse atuar como consultora nas áreas de gestão de custos, contábil, pessoas e financeira.</p>
            <p>Encontrei e nessa empresa eu atuei por 11 anos. Em paralelo me especializei em Gestão Empresarial, Controladoria e Administração Financeira. Depois de ser <em>controller</em> nessa empresa, assumi a gerência onde tive a experiência de trabalhar numa empresa complexa de forma sistêmica. Era a microeconomia posta em prática.</p>
            <p className="font-medium text-foreground">Hoje sou consultora para treinamento de equipes de custos e a minha satisfação é ensinar o que sei bem para que as empresas tenham autonomia na formação de custos e obtenham melhores resultados.</p>
              </div>
            </details>
          </div>
        </div>
      </section>

      <section id="treinamento" className="bg-primary py-16 text-primary-foreground sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="eyebrow">Treinamento in Company</p>
          <h2 className="mt-3 max-w-3xl text-4xl md:text-5xl">Formação e Gestão de Custos</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              ["Um problema cultural", "Ao longo do tempo, observei que os critérios de custos aprendidos nas escolas e universidades brasileiras são dos Estados Unidos. Isso traz um problema cultural, pois somos tão diferentes! Como isso pode dar certo?"],
              ["Técnicas que funcionam", "As respostas que obtive são as técnicas que utilizo para definir custo. Elas levam em conta as nossas particularidades e funcionam no dia a dia, sem dispensar o que aprendemos nas academias, mas indo além. A diferença é a forma como tudo isso é encadeado no dia a dia."],
              ["Equipe capacitada", "Fazer um bom custo faz toda a diferença, pois é através dele que você encontra o preço de venda. Analisamos como tudo é feito, identificando melhorias para que as perdas sejam minimizadas e os ganhos colocados em destaque — e deixo a equipe do cliente capacitada para dar continuidade."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl border border-primary-foreground/20 bg-primary-foreground/5 p-6 sm:p-8 transition hover:border-accent">
                <h3 className="text-2xl">{t}</h3>
                <p className="mt-3 leading-relaxed opacity-80">{d}</p>
              </div>
            ))}
          </div>
          <a href="/treinamento-in-company/" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-lg bg-accent px-5 py-3 font-bold text-accent-foreground hover:brightness-110">Conheça o treinamento <ArrowRight aria-hidden="true" className="size-4" /></a>
        </div>
      </section>

      <section id="conteudos" className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-4xl leading-tight sm:text-5xl">Conteúdos para sua empresa</h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">Aprenda mais sobre custos, preços, perdas e gestão empresarial.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {articles.slice(0, 3).map(article => (
              <a key={article.id} href={`/conteudos/#${article.id}`} className="service-card flex flex-col rounded-2xl border border-border bg-card p-6">
                <h3 className="text-2xl">{article.title}</h3>
                <p className="mt-4 flex-1 leading-relaxed text-muted-foreground">{article.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 font-bold text-primary">Ler conteúdo <ArrowRight aria-hidden="true" className="size-4" /></span>
              </a>
            ))}
          </div>
          <a href="/conteudos/" className="mt-8 inline-flex min-h-12 items-center gap-2 font-bold text-primary underline decoration-accent underline-offset-4">Ver todos os conteúdos <ArrowRight aria-hidden="true" className="size-4" /></a>
        </div>
      </section>

      <section id="oportunidades" className="border-y border-border bg-secondary/45 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <p className="eyebrow">Em breve</p>
          <h2 className="mt-3 text-4xl md:text-5xl">Oportunidades Imobiliárias</h2>
          <p className="mt-4 text-muted-foreground">... em construção</p>
        </div>
      </section>

      <section id="perguntas-frequentes" className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-6">
          <p className="eyebrow">Dúvidas frequentes</p>
          <h2 className="mt-3 text-4xl md:text-5xl">Consultoria e gestão de custos: perguntas frequentes</h2>
          <div className="mt-8 space-y-3">
            {faq.map(([question, answer]) => (
              <details key={question} className="rounded-xl border border-border bg-card p-5 sm:p-6">
                <summary className="cursor-pointer font-bold text-foreground">{question}</summary>
                <p className="mt-3 leading-relaxed text-muted-foreground">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ContactForm />
    </SiteLayout>
    </>
  );
}
