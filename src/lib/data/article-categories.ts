import type { ArticleCategoryMeta } from "@/lib/types/article";

/**
 * As 17 categorias exigidas pelo cliente para o Centro de Aprendizado.
 * Alimentam os filtros/pills do índice `/aprenda`. Nem todas têm artigos
 * reais nesta fase — categorias sem conteúdo mostram um estado vazio
 * elegante em vez de desaparecer, já fixando a arquitetura de informação
 * completa para as próximas fases.
 */
export const articleCategories: ArticleCategoryMeta[] = [
  {
    slug: "introducao-aos-investimentos",
    label: "Introdução aos Investimentos",
    description: "Os primeiros conceitos para quem está começando a entender o mundo dos investimentos.",
    icon: "Compass",
  },
  {
    slug: "como-comecar",
    label: "Como começar",
    description: "Passo a passo prático para dar os primeiros passos como investidor.",
    icon: "Rocket",
  },
  {
    slug: "renda-fixa",
    label: "Renda Fixa",
    description: "Tesouro Direto, CDB, LCI, LCA e outros títulos previsíveis.",
    icon: "ShieldCheck",
  },
  {
    slug: "renda-variavel",
    label: "Renda Variável",
    description: "Ações, fundos imobiliários e outros ativos com retorno não garantido.",
    icon: "TrendingUp",
  },
  {
    slug: "bolsa-de-valores",
    label: "Bolsa de Valores",
    description: "Como funciona o pregão, índices e a negociação de ativos na B3.",
    icon: "LineChart",
  },
  {
    slug: "fiis",
    label: "FIIs",
    description: "Fundos de investimento imobiliário e seus dividendos mensais.",
    icon: "Building2",
  },
  {
    slug: "etfs",
    label: "ETFs",
    description: "Fundos de índice para diversificar com um único ativo.",
    icon: "Layers",
  },
  {
    slug: "fundos",
    label: "Fundos",
    description: "Fundos de investimento geridos profissionalmente.",
    icon: "PiggyBank",
  },
  {
    slug: "criptomoedas",
    label: "Criptomoedas",
    description: "Bitcoin, blockchain e o universo dos ativos digitais.",
    icon: "Bitcoin",
  },
  {
    slug: "analise-tecnica",
    label: "Análise Técnica",
    description: "Gráficos, tendências e padrões de preço.",
    icon: "CandlestickChart",
  },
  {
    slug: "analise-fundamentalista",
    label: "Análise Fundamentalista",
    description: "Avaliação de empresas por balanços, indicadores e valuation.",
    icon: "FileSearch",
  },
  {
    slug: "gestao-de-risco",
    label: "Gestão de Risco",
    description: "Como proteger a carteira e dimensionar posições com responsabilidade.",
    icon: "ShieldAlert",
  },
  {
    slug: "dividendos",
    label: "Dividendos",
    description: "Como funcionam os proventos e as estratégias de renda passiva.",
    icon: "Coins",
  },
  {
    slug: "economia",
    label: "Economia",
    description: "Indicadores, juros e o cenário macroeconômico que move os mercados.",
    icon: "Globe",
  },
  {
    slug: "planejamento-financeiro",
    label: "Planejamento Financeiro",
    description: "Organização financeira pessoal antes e durante a jornada de investidor.",
    icon: "Wallet",
  },
  {
    slug: "imposto-de-renda",
    label: "Imposto de Renda",
    description: "Tributação de investimentos e declaração anual.",
    icon: "Receipt",
  },
  {
    slug: "glossario-financeiro",
    label: "Glossário Financeiro",
    description: "Explicações mais longas sobre conceitos e termos do mercado.",
    icon: "BookOpen",
  },
];
