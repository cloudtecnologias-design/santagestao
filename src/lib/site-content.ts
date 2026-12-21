export const SITE_URL = "https://santagestao.com.br/";
export const CONTACT_EMAIL = "eni@santagestao.com.br";

export const services = [
  {
    slug: "gestao-de-custos",
    title: "Gestão de custos",
    description:
      "Conheça a composição dos custos, identifique perdas e desenvolva critérios de análise adequados à realidade da empresa.",
    intro:
      "A gestão de custos começa com a compreensão de como os recursos são utilizados em cada etapa da atividade empresarial. O objetivo é transformar informações dispersas em uma base confiável para decisões.",
    topics: [
      [
        "Mapeamento dos custos",
        "Identificar os recursos, os processos e os critérios utilizados para apurar os custos dos produtos e serviços.",
      ],
      [
        "Análise de perdas e oportunidades",
        "Avaliar diferenças entre o que foi previsto e o que ocorreu, sem confundir redução de custos com cortes indiscriminados.",
      ],
      [
        "Autonomia da equipe",
        "Desenvolver critérios e rotinas para que a equipe consiga manter e revisar as informações de custos no dia a dia.",
      ],
    ],
  },
  {
    slug: "formacao-de-precos",
    title: "Formação de preços de venda",
    description:
      "Relacione custos, despesas e margens para avaliar a viabilidade dos preços e tomar decisões mais conscientes.",
    intro:
      "Um preço de venda precisa ser analisado tanto em relação ao mercado quanto à estrutura de custos da empresa. A Santa Gestão trabalha com a formação de custos como base para a análise de preços.",
    topics: [
      [
        "Custos e despesas",
        "Compreender os componentes que precisam ser considerados na análise do preço de cada produto ou serviço.",
      ],
      [
        "Margens e resultados",
        "Avaliar a contribuição das vendas e o efeito de descontos, mudanças de custos e volumes sobre os resultados.",
      ],
      [
        "Revisão de critérios",
        "Organizar as informações usadas pela equipe para que alterações nos custos possam ser refletidas na análise dos preços.",
      ],
    ],
  },
  {
    slug: "treinamento-in-company",
    title: "Treinamento in company",
    description:
      "Capacite as equipes para calcular, interpretar e gerenciar os custos com mais autonomia e consistência.",
    intro:
      "O treinamento é voltado para empresas que querem desenvolver a capacidade interna de organizar e analisar informações de custos. A realidade dos processos da equipe é o ponto de partida.",
    topics: [
      [
        "Formação e gestão de custos",
        "Relacionar os conhecimentos técnicos às situações concretas da operação empresarial.",
      ],
      [
        "Integração das áreas",
        "Compreender como as informações geradas em diferentes etapas afetam a apuração dos custos.",
      ],
      [
        "Continuidade do trabalho",
        "Preparar a equipe do cliente para aplicar o aprendizado e manter os critérios de análise após a capacitação.",
      ],
    ],
  },
  {
    slug: "consultoria-empresarial",
    title: "Consultoria empresarial",
    description:
      "Integre gestão de custos, controladoria e informações financeiras para apoiar as decisões e os resultados.",
    intro:
      "A consultoria da Santa Gestão tem como foco compreender a empresa de forma sistêmica, relacionando custos, processos e resultados. A economista Eni Bitencourt dos Santos reúne experiência em controladoria, gestão empresarial e administração financeira.",
    topics: [
      [
        "Compreensão do contexto",
        "Conversar sobre os desafios da empresa, suas práticas atuais e as informações disponíveis para análise.",
      ],
      [
        "Gestão e controladoria",
        "Avaliar a coerência das informações e como elas podem apoiar o acompanhamento dos resultados.",
      ],
      [
        "Desenvolvimento das equipes",
        "Relacionar a análise dos processos à capacitação das pessoas responsáveis pelas informações.",
      ],
    ],
  },
] as const;

export type Service = (typeof services)[number];

export const servicePath = (service: Service) => `/${service.slug}/`;

export const articles = [
  {
    id: "custos-e-despesas",
    title: "Custos e despesas: qual é a diferença?",
    description: "Entenda por que essa distinção é importante para a gestão.",
    paragraphs: [
      "Custos estão relacionados à produção de bens ou à prestação de serviços. Despesas, em termos gerenciais, são gastos ligados à administração, à comercialização e a outras atividades necessárias ao funcionamento do negócio. A classificação precisa considerar a realidade e a atividade de cada empresa.",
      "Separar esses grupos ajuda a entender o que cada produto ou serviço consome e quais recursos são necessários para manter a estrutura. Antes de comparar períodos ou rever preços, é importante conferir se os critérios de classificação são consistentes.",
    ],
    service: services[0],
  },
  {
    id: "formacao-precos",
    title: "O que considerar na formação do preço de venda?",
    description: "Vá além de copiar o preço praticado pelos concorrentes.",
    paragraphs: [
      "O preço precisa ser compatível com o mercado e, ao mesmo tempo, analisado em relação aos custos, às despesas, aos tributos aplicáveis e à margem esperada. Copiar um concorrente não revela se a empresa tem a mesma estrutura ou os mesmos volumes de venda.",
      "Uma boa análise compara cenários: variações na quantidade vendida, descontos concedidos e mudanças nos custos podem alterar o resultado. Manter dados atualizados é essencial para que a decisão não se apoie em premissas antigas.",
    ],
    service: services[1],
  },
  {
    id: "reducao-perdas",
    title: "Como identificar perdas sem prejudicar a operação?",
    description: "Observe os processos antes de decidir onde reduzir custos.",
    paragraphs: [
      "Desperdícios, retrabalho, consumo fora do padrão e informações inconsistentes são sinais que merecem investigação. Uma análise de custos deve ajudar a encontrar a origem da diferença, e não conduzir automaticamente a cortes de recursos.",
      "Comece registrando o realizado, comparando-o com a expectativa e conversando com quem executa as atividades. Priorize mudanças que possam ser acompanhadas e verificadas, considerando também a qualidade e a continuidade da operação.",
    ],
    service: services[0],
  },
  {
    id: "controladoria",
    title: "Qual é o papel da controladoria na gestão?",
    description: "Entenda como informações de áreas diferentes ajudam nas decisões.",
    paragraphs: [
      "A controladoria organiza e analisa informações que apoiam o planejamento e o acompanhamento dos resultados. Por isso, precisa dialogar com áreas como produção, vendas, contabilidade e finanças, em vez de olhar apenas para relatórios isolados.",
      "Critérios compartilhados e informações coerentes ajudam os gestores a interpretar diferenças entre o planejado e o realizado. A capacitação das equipes é importante para que essa rotina não dependa exclusivamente de uma pessoa.",
    ],
    service: services[3],
  },
  {
    id: "quando-contratar-consultoria",
    title: "Quando buscar uma consultoria em gestão de custos?",
    description: "Reconheça situações em que um olhar especializado pode ajudar.",
    paragraphs: [
      "Dificuldade para explicar a margem dos produtos, divergências frequentes entre relatórios ou dependência de controles que poucas pessoas entendem são sinais de que os critérios merecem revisão.",
      "A consultoria pode apoiar a organização das informações e a investigação das causas. O treinamento da equipe interna complementa esse trabalho, criando condições para manter os processos e avaliar os resultados no cotidiano.",
    ],
    service: services[2],
  },
] as const;

export function pageHead(title: string, description: string, path: string) {
  const url = new URL(path, SITE_URL).href;
  const pageTitle = `${title} | Santa Gestão`;
  return {
    meta: [
      { title: pageTitle },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:site_name", content: "Santa Gestão" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: pageTitle },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
