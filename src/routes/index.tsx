import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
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
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: DESC },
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

const nav: [string, string][] = [
  ["Início", "#inicio"], ["Sobre nós", "#sobre"], ["Treinamento", "#treinamento"],
  ["Oportunidades", "#oportunidades"], ["Centro Quantec", "https://centroquantec.com.br/"], ["Perguntas frequentes", "#perguntas-frequentes"], ["Contato", "#contato"],
];

const isExternal = (href: string) => /^https?:\/\//.test(href);

export function Index() {
  const [open, setOpen] = useState(false);
  const [heroImageFailed, setHeroImageFailed] = useState(false);
  const [portraitImageFailed, setPortraitImageFailed] = useState(false);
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
                itemListElement: ["Consultoria em gestão de custos", "Formação de preços de venda", "Treinamento in company em gestão de custos"].map(name => ({
                  "@type": "Offer",
                  itemOffered: { "@type": "Service", name, provider: { "@id": `${SITE_URL}#organization` }, url: `${SITE_URL}#treinamento` },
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
    <div className="font-sans">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-primary-foreground/10 bg-primary/90 text-primary-foreground backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#inicio" className="font-display text-xl tracking-wide">Santa <span className="text-accent">Gestão</span></a>
          <nav className="hidden gap-8 text-sm md:flex">
            {nav.map(([l, h]) => <a key={h} href={h} {...(isExternal(h) ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="opacity-80 transition hover:text-accent hover:opacity-100">{l}</a>)}
          </nav>
          <button className="md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
        </div>
        {open && (
          <nav className="flex flex-col gap-4 px-6 pb-6 md:hidden">
            {nav.map(([l, h]) => <a key={h} href={h} {...(isExternal(h) ? { target: "_blank", rel: "noopener noreferrer" } : {})} onClick={() => setOpen(false)}>{l}</a>)}
          </nav>
        )}
      </header>

      <main>
      <section id="inicio" className="bg-hero relative flex min-h-screen items-center text-primary-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-28 pb-20 md:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="eyebrow">Consultoria empresarial</p>
            <h1 className="mt-4 text-5xl leading-tight md:text-7xl">Formação e Gestão de Custos para Empresas</h1>
            <p className="mt-3 text-lg font-medium text-accent">Consultoria empresarial e treinamento in company</p>
            <p className="mt-6 max-w-xl text-lg opacity-85">{DESC}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#treinamento" className="rounded-md bg-accent px-6 py-3 font-bold text-accent-foreground transition hover:brightness-110">Conheça o treinamento</a>
              <a href="mailto:eni@santagestao.com.br" className="rounded-md border border-primary-foreground/30 px-6 py-3 transition hover:border-accent hover:text-accent">Fale conosco</a>
            </div>
          </div>
          {heroImageFailed ? (
            <div role="img" aria-label="Santa Gestão" className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-lg border border-accent/40 bg-gradient-to-br from-primary via-primary to-primary/80 p-8 text-center shadow-2xl ring-1 ring-accent/30">
              <span className="font-display text-4xl tracking-wide text-primary-foreground sm:text-5xl">Santa <span className="text-accent">Gestão</span></span>
              <span className="mt-4 max-w-xs text-sm text-primary-foreground/75">Consultoria empresarial e gestão de custos</span>
            </div>
          ) : (
            <img src={logoAsset.url} width={264} height={146} alt="Santa Gestão — consultoria empresarial e treinamento em gestão de custos" onError={() => setHeroImageFailed(true)} className="w-full rounded-lg shadow-2xl ring-1 ring-accent/30" />
          )}
        </div>
      </section>

      <section id="sobre" className="py-24">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-[1fr_1.6fr]">
          <div className="md:sticky md:top-28 md:self-start">
            {portraitImageFailed ? (
              <div role="img" aria-label="Eni Bitencourt dos Santos" className="flex aspect-[4/5] w-full items-center justify-center rounded-lg bg-secondary shadow-xl">
                <span className="font-display text-7xl text-primary">EB</span>
              </div>
            ) : (
              <img src={portraitAsset.url} width={731} height={1024} alt="Eni Bitencourt dos Santos" onError={() => setPortraitImageFailed(true)} className="w-full rounded-lg object-cover shadow-xl" />
            )}
            <h3 className="mt-6 text-2xl">Eni Bitencourt dos Santos</h3>
            <p className="mt-2 text-sm text-muted-foreground">Economista, Consultora Empresarial com foco nos Resultados Pretendidos, pesquisadora de terapias alternativas e saúde há mais de 30 anos.</p>
          </div>
          <div className="space-y-5 leading-relaxed text-muted-foreground">
            <p className="eyebrow">Sobre nós</p>
            <h2 className="text-4xl text-foreground md:text-5xl">A nossa história</h2>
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
        </div>
      </section>

      <section id="treinamento" className="bg-primary py-24 text-primary-foreground">
        <div className="mx-auto max-w-6xl px-6">
          <p className="eyebrow">Treinamento in Company</p>
          <h2 className="mt-3 max-w-3xl text-4xl md:text-5xl">Formação e Gestão de Custos</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              ["Um problema cultural", "Ao longo do tempo, observei que os critérios de custos aprendidos nas escolas e universidades brasileiras são dos Estados Unidos. Isso traz um problema cultural, pois somos tão diferentes! Como isso pode dar certo?"],
              ["Técnicas que funcionam", "As respostas que obtive são as técnicas que utilizo para definir custo. Elas levam em conta as nossas particularidades e funcionam no dia a dia, sem dispensar o que aprendemos nas academias, mas indo além. A diferença é a forma como tudo isso é encadeado no dia a dia."],
              ["Equipe capacitada", "Fazer um bom custo faz toda a diferença, pois é através dele que você encontra o preço de venda. Analisamos como tudo é feito, identificando melhorias para que as perdas sejam minimizadas e os ganhos colocados em destaque — e deixo a equipe do cliente capacitada para dar continuidade."],
            ].map(([t, d], i) => (
              <div key={t} className="rounded-lg border border-primary-foreground/15 p-8 transition hover:border-accent">
                <span className="font-display text-4xl text-accent">0{i + 1}</span>
                <h3 className="mt-4 text-2xl">{t}</h3>
                <p className="mt-3 leading-relaxed opacity-80">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="oportunidades" className="py-24">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <p className="eyebrow">Em breve</p>
          <h2 className="mt-3 text-4xl md:text-5xl">Oportunidades Imobiliárias</h2>
          <p className="mt-4 text-muted-foreground">... em construção</p>
        </div>
      </section>

      <section id="perguntas-frequentes" className="py-24">
        <div className="mx-auto max-w-4xl px-6">
          <p className="eyebrow">Dúvidas frequentes</p>
          <h2 className="mt-3 text-4xl md:text-5xl">Consultoria e gestão de custos: perguntas frequentes</h2>
          <div className="mt-10 space-y-6">
            {faq.map(([question, answer]) => (
              <article key={question} className="rounded-lg border border-border p-6">
                <h3 className="text-xl text-foreground">{question}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contato" className="bg-secondary py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="eyebrow">Fale conosco</p>
          <h2 className="mt-3 text-4xl md:text-5xl">Vamos conversar?</h2>
          <p className="mt-4 text-muted-foreground">Leve mais resultado para sua empresa com uma gestão de custos feita para a nossa realidade.</p>
          <a href="mailto:eni@santagestao.com.br" className="mt-8 inline-block rounded-md bg-primary px-8 py-4 font-bold text-primary-foreground transition hover:bg-accent hover:text-accent-foreground">eni@santagestao.com.br</a>
        </div>
      </section>

      </main>
      <footer className="bg-primary py-10 text-sm text-primary-foreground/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
          <p>© 2027 Santa Gestão</p>
          <a href="https://centroquantec.com.br/" target="_blank" rel="noopener noreferrer" className="hover:text-accent">Centro Quantec</a>
        </div>
        <p className="mx-auto mt-6 max-w-6xl px-6 text-center">
          <a href="https://www.vipart.com.br" target="_blank" rel="noopener noreferrer" className="hover:text-accent">Vip Art © 2026 Todos os direitos reservados.</a>
        </p>
      </footer>
    </div>
    </>
  );
}
