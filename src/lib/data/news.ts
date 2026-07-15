import type { NewsArticle, NewsCategorySlug } from "@/lib/types/news";
import type { ArticleBlock } from "@/lib/types/article";
import type { DiscoveryItem } from "@/lib/types/discovery";
import { homeDiscoveryItems } from "@/lib/data/discovery";

const WORDS_PER_MINUTE = 200;
const MIN_READING_MINUTES = 3;

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function estimateReadingTime(body: ArticleBlock[]): number {
  let words = 0;
  for (const block of body) {
    if (block.type === "heading" || block.type === "paragraph" || block.type === "quote") {
      words += countWords(block.text);
    } else if (block.type === "list") {
      words += block.items.reduce((sum, item) => sum + countWords(item), 0);
    } else if (block.type === "callout") {
      words += countWords(block.text);
    }
  }
  return Math.max(MIN_READING_MINUTES, Math.round(words / WORDS_PER_MINUTE));
}

type NewsInput = Omit<NewsArticle, "readingTimeMinutes">;

function buildNews(input: NewsInput): NewsArticle {
  return { ...input, readingTimeMinutes: estimateReadingTime(input.body) };
}

const petrobrasDividendos = buildNews({
  slug: "petrobras-anuncia-novo-programa-de-dividendos",
  title: "Petrobras anuncia novo programa de distribuição de dividendos extraordinários",
  dek: "Companhia sinaliza manutenção da política de remuneração aos acionistas mesmo em cenário de preços de petróleo mais voláteis.",
  category: "empresas",
  tags: ["petrobras", "dividendos", "petróleo"],
  coverVariant: "coins",
  publishedLabel: "há 3 horas",
  featured: true,
  relatedAssets: [{ symbol: "PETR4", name: "Petrobras PN", href: "/investimentos/acoes/petr4" }],
  relatedArticleSlugs: ["fiis-dividendos-mensais"],
  discoveryExcludeId: "acoes-dividendos",
  marketImpacts: [
    { direction: "positive", text: "Ação da Petrobras (PETR4) tende a reagir positivamente no curto prazo, dado o histórico de forte atratividade a investidores de dividendos." },
    { direction: "neutral", text: "Impacto limitado sobre o Ibovespa como um todo, já que o peso da notícia é específico ao setor de petróleo e gás." },
  ],
  body: [
    {
      type: "paragraph",
      text: "A Petrobras comunicou ao mercado a manutenção de sua política de remuneração aos acionistas, com um novo programa de distribuição de dividendos extraordinários a ser pago nas próximas semanas. A companhia reforçou que a decisão segue o modelo de distribuição baseado no fluxo de caixa livre, mesmo em um trimestre marcado por maior volatilidade nos preços internacionais do petróleo.",
    },
    { type: "heading", id: "o-que-motivou", text: "O que motivou o anúncio" },
    {
      type: "paragraph",
      text: "Segundo a companhia, a geração de caixa operacional dos últimos meses superou as expectativas internas, mesmo com o custo de investimentos em exploração e produção em alta. A administração optou por distribuir parte relevante desse excedente aos acionistas, em linha com a política de dividendos vigente desde 2021.",
    },
    {
      type: "callout",
      tone: "info",
      text: "A Petrobras é historicamente uma das maiores pagadoras de dividendos da bolsa brasileira, o que atrai um perfil de investidor voltado a renda passiva.",
    },
    { type: "heading", id: "reacao-do-mercado", text: "Como o mercado reagiu" },
    {
      type: "paragraph",
      text: "Analistas de mercado avaliam o anúncio como positivo para o curto prazo, mas alertam que a sustentabilidade desses pagamentos depende diretamente da trajetória dos preços do petróleo e das decisões de investimento da companhia em novos projetos de exploração.",
    },
    {
      type: "list",
      items: [
        "Dividendos extraordinários costumam impulsionar o preço da ação no curto prazo (efeito de anúncio)",
        "O valor por ação pago cai proporcionalmente após a data de corte (\"ex-dividendo\")",
        "Investidores de longo prazo tendem a olhar mais para a consistência da política do que para um único anúncio",
      ],
    },
  ],
});

const selicJuros = buildNews({
  slug: "banco-central-mantem-selic-e-sinaliza-cautela",
  title: "Banco Central mantém a Selic e sinaliza cautela com a inflação de serviços",
  dek: "Comitê de Política Monetária decide pela manutenção da taxa básica, citando resiliência da inflação em componentes mais sensíveis à demanda interna.",
  category: "banco-central",
  tags: ["selic", "juros", "copom", "inflação"],
  coverVariant: "grid",
  publishedLabel: "há 1 dia",
  featured: true,
  relatedAssets: [{ symbol: "Tesouro Selic", name: "Tesouro Selic", href: "/investimentos/renda-fixa/tesouro-selic" }],
  relatedArticleSlugs: ["renda-fixa-vs-renda-variavel"],
  discoveryExcludeId: "renda-fixa-risco",
  marketImpacts: [
    { direction: "neutral", text: "Manutenção da Selic já era amplamente esperada pelo mercado, reduzindo o potencial de surpresa em ativos de renda fixa." },
    { direction: "negative", text: "Sinalização de cautela pode postergar expectativas de corte de juros, pressionando setores mais sensíveis a crédito, como construção civil e varejo." },
  ],
  body: [
    {
      type: "paragraph",
      text: "O Comitê de Política Monetária decidiu, por unanimidade, manter a taxa básica de juros no nível atual, em linha com as expectativas da maioria dos analistas consultados antes da reunião. A decisão veio acompanhada de um comunicado com tom mais cauteloso do que o esperado por parte do mercado.",
    },
    { type: "heading", id: "o-que-disse-o-comite", text: "O que disse o comitê" },
    {
      type: "paragraph",
      text: "No comunicado, o colegiado destacou que, embora a inflação de bens industriais tenha mostrado sinais de desaceleração, os componentes de serviços — mais ligados à demanda doméstica e ao mercado de trabalho — continuam resistentes, o que exige cautela antes de iniciar um novo ciclo de flexibilização monetária.",
    },
    {
      type: "quote",
      text: "A convergência da inflação para a meta segue sendo o objetivo central da política monetária, e o comitê não hesitará em ajustar o ritmo caso o cenário assim exija.",
      author: "Comunicado do Comitê de Política Monetária",
    },
    { type: "heading", id: "impacto-para-investidor", text: "O que isso significa para o investidor" },
    {
      type: "paragraph",
      text: "Com juros altos por mais tempo, investimentos de renda fixa pós-fixados (como Tesouro Selic e CDBs ligados ao CDI) continuam entregando rentabilidade nominal elevada, o que reforça o apelo desses ativos frente à renda variável no curto prazo — embora isso não elimine a importância da diversificação de longo prazo.",
    },
    {
      type: "list",
      items: [
        "Renda fixa pós-fixada continua atrativa enquanto os juros permanecem elevados",
        "Setores sensíveis a crédito (varejo, construção civil) tendem a sentir mais o custo do dinheiro caro",
        "Empresas exportadoras e menos dependentes de crédito doméstico tendem a ser menos afetadas",
      ],
    },
  ],
});

const bitcoinEtf = buildNews({
  slug: "fundos-de-bitcoin-registram-forte-entrada-de-capital",
  title: "Fundos negociados de Bitcoin registram forte entrada de capital institucional",
  dek: "Volume recorde de aportes em fundos ligados ao Bitcoin reforça a tese de adoção crescente por investidores institucionais.",
  category: "criptomoedas",
  tags: ["bitcoin", "etf", "institucional"],
  coverVariant: "orbit",
  publishedLabel: "há 5 horas",
  featured: true,
  relatedAssets: [{ symbol: "BTC", name: "Bitcoin", href: "/criptomoedas/bitcoin" }],
  relatedArticleSlugs: ["renda-fixa-vs-renda-variavel"],
  discoveryExcludeId: "bitcoin-motor",
  marketImpacts: [
    { direction: "positive", text: "Entrada institucional sustentada tende a reduzir a volatilidade percebida do Bitcoin no médio prazo, embora oscilações de curto prazo continuem existindo." },
    { direction: "neutral", text: "Impacto restrito ao ecossistema cripto; baixa correlação direta com mercados de ações tradicionais no curto prazo." },
  ],
  body: [
    {
      type: "paragraph",
      text: "Fundos negociados em bolsa com exposição direta ao Bitcoin registraram, na última semana, um dos maiores volumes de entrada de capital desde seu lançamento, segundo dados consolidados por gestoras internacionais. O movimento é interpretado por analistas como um sinal de maturidade crescente da classe de ativos entre investidores institucionais.",
    },
    { type: "heading", id: "por-que-importa", text: "Por que isso importa" },
    {
      type: "paragraph",
      text: "A entrada de capital institucional tende a ampliar a liquidez do mercado de Bitcoin e, historicamente, tem sido associada a períodos de valorização mais sustentada do ativo — em contraste com movimentos especulativos de curto prazo impulsionados majoritariamente por investidores de varejo.",
    },
    {
      type: "callout",
      tone: "info",
      text: "Fundos negociados em bolsa (ETFs) permitem que investidores institucionais ganhem exposição ao Bitcoin sem precisar lidar diretamente com custódia de criptoativos.",
    },
    { type: "heading", id: "cautela-recomendada", text: "Cautela ainda recomendada" },
    {
      type: "paragraph",
      text: "Apesar do otimismo, especialistas reforçam que o Bitcoin continua sendo um ativo de alta volatilidade, sujeito a movimentos abruptos de preço em janelas curtas de tempo. A recomendação geral é que a exposição a criptoativos represente uma fração limitada da carteira, proporcional à tolerância a risco do investidor.",
    },
  ],
});

const ipcaAlimentos = buildNews({
  slug: "ipca-surpreende-com-alta-em-alimentos",
  title: "IPCA do mês surpreende com alta acima do esperado em alimentos",
  dek: "Índice oficial de inflação veio acima da mediana das projeções, pressionado principalmente por itens da cesta básica.",
  category: "inflacao",
  tags: ["ipca", "inflação", "alimentos"],
  coverVariant: "peaks",
  publishedLabel: "há 2 dias",
  relatedArticleSlugs: ["renda-fixa-vs-renda-variavel"],
  discoveryExcludeId: "renda-fixa-risco",
  marketImpacts: [
    { direction: "negative", text: "Inflação acima do esperado reduz o espaço para cortes de juros no curto prazo, pressionando ativos de renda variável mais sensíveis a crédito." },
    { direction: "positive", text: "Títulos indexados à inflação (Tesouro IPCA+) tendem a ganhar atratividade relativa em cenários de inflação persistente." },
  ],
  body: [
    {
      type: "paragraph",
      text: "O índice oficial de inflação do país veio acima da mediana das projeções de mercado, impulsionado principalmente pela alta de preços em itens da cesta básica, como proteínas e hortifrútis. O resultado reabriu o debate sobre o ritmo de futuros movimentos da política monetária.",
    },
    { type: "heading", id: "o-que-pesou", text: "O que mais pesou no índice" },
    {
      type: "list",
      items: [
        "Alimentação e bebidas: principal contribuição individual para a alta do mês",
        "Habitação: leve alta, refletindo reajustes em tarifas de energia em algumas regiões",
        "Transportes: variação próxima da estabilidade no período",
      ],
    },
    {
      type: "paragraph",
      text: "Economistas consultados avaliam que o resultado, embora pontual, reforça a necessidade de acompanhamento próximo dos próximos meses antes de qualquer conclusão sobre uma tendência mais estrutural de aceleração da inflação de alimentos.",
    },
    {
      type: "callout",
      tone: "warning",
      text: "Um único resultado de inflação acima do esperado não define uma tendência — o mercado costuma esperar por 2 a 3 leituras consecutivas antes de revisar expectativas de forma mais significativa.",
    },
  ],
});

const nasdaqTecnologia = buildNews({
  slug: "acoes-de-tecnologia-lideram-alta-em-nova-york",
  title: "Ações de tecnologia lideram alta em Nova York após resultados trimestrais",
  dek: "Balanços melhores do que o esperado de grandes empresas do setor impulsionam os principais índices americanos.",
  category: "tecnologia",
  tags: ["nasdaq", "tecnologia", "estados unidos"],
  coverVariant: "waves",
  publishedLabel: "há 8 horas",
  relatedArticleSlugs: ["juros-compostos"],
  discoveryExcludeId: "etfs-diversificacao",
  marketImpacts: [
    { direction: "positive", text: "Índices de tecnologia nos Estados Unidos tendem a puxar o sentimento global de risco no curto prazo, incluindo mercados emergentes." },
    { direction: "neutral", text: "Efeito indireto e limitado sobre ativos brasileiros específicos, exceto por eventual apetite por risco global." },
  ],
  body: [
    {
      type: "paragraph",
      text: "Os principais índices de tecnologia negociados em Nova York encerraram o pregão em forte alta, impulsionados por resultados trimestrais acima do esperado de algumas das maiores empresas do setor. O movimento reverteu parte do pessimismo observado nas semanas anteriores, ligado a temores sobre desaceleração de gastos com inteligência artificial.",
    },
    { type: "heading", id: "destaques-dos-balancos", text: "Destaques dos balanços" },
    {
      type: "paragraph",
      text: "As empresas destacaram crescimento de receita em serviços de computação em nuvem e maior eficiência de custos operacionais, o que ajudou a compensar a percepção de desaceleração em outras frentes de negócio.",
    },
    {
      type: "list",
      items: [
        "Receita em serviços de nuvem cresceu acima da mediana das expectativas de analistas",
        "Margens operacionais melhoraram com programas de eficiência de custos",
        "Guidance (projeção) para os próximos trimestres foi recebido de forma positiva pelo mercado",
      ],
    },
    {
      type: "callout",
      tone: "success",
      text: "Resultados trimestrais consistentes tendem a ter mais peso sobre o preço de uma ação no longo prazo do que oscilações de curto prazo ligadas a notícias isoladas.",
    },
  ],
});

const chinaEconomia = buildNews({
  slug: "china-anuncia-estimulos-para-reaquecer-economia",
  title: "China anuncia novo pacote de estímulos para reaquecer a economia doméstica",
  dek: "Medidas incluem redução de compulsório bancário e incentivos ao consumo interno, em resposta a sinais de desaceleração.",
  category: "economia-mundial",
  tags: ["china", "economia global", "estímulos"],
  coverVariant: "grid",
  publishedLabel: "há 1 dia",
  relatedArticleSlugs: ["renda-fixa-vs-renda-variavel"],
  discoveryExcludeId: "etfs-diversificacao",
  marketImpacts: [
    { direction: "positive", text: "Estímulos na China tendem a beneficiar exportadoras brasileiras de commodities, como minério de ferro e soja, dada a relevância do país como comprador." },
    { direction: "neutral", text: "Efeito sobre a bolsa brasileira como um todo depende da magnitude e da velocidade de implementação das medidas anunciadas." },
  ],
  body: [
    {
      type: "paragraph",
      text: "O governo chinês anunciou um novo conjunto de medidas de estímulo econômico, incluindo redução do compulsório bancário e incentivos ao consumo interno, em resposta a sinais recentes de desaceleração da atividade econômica no país.",
    },
    { type: "heading", id: "o-que-inclui-o-pacote", text: "O que inclui o pacote" },
    {
      type: "list",
      items: [
        "Redução do percentual de reservas obrigatórias dos bancos, liberando mais crédito para a economia",
        "Incentivos fiscais para consumo de bens duráveis",
        "Medidas de apoio ao setor imobiliário, ainda em processo de reequilíbrio após anos de forte alavancagem",
      ],
    },
    {
      type: "heading", id: "por-que-importa-para-o-brasil", text: "Por que isso importa para o Brasil",
    },
    {
      type: "paragraph",
      text: "A China é o principal parceiro comercial do Brasil, especialmente na compra de commodities como minério de ferro e soja. Um reaquecimento da demanda chinesa tende a ser positivo para empresas exportadoras brasileiras ligadas a esses setores, com efeitos potenciais sobre o câmbio e sobre índices acionários locais.",
    },
    {
      type: "callout",
      tone: "info",
      text: "Empresas brasileiras com forte exposição a exportações de commodities tendem a ser as mais sensíveis a mudanças no ritmo de crescimento da economia chinesa.",
    },
  ],
});

export const newsArticles: NewsArticle[] = [
  petrobrasDividendos,
  selicJuros,
  bitcoinEtf,
  ipcaAlimentos,
  nasdaqTecnologia,
  chinaEconomia,
];

export function getNewsBySlug(slug: string): NewsArticle | undefined {
  return newsArticles.find((news) => news.slug === slug.toLowerCase());
}

export function getNewsByCategory(category: NewsCategorySlug): NewsArticle[] {
  return newsArticles.filter((news) => news.category === category);
}

export function getFeaturedNews(limit = 3): NewsArticle[] {
  const featured = newsArticles.filter((news) => news.featured);
  return (featured.length > 0 ? featured : newsArticles).slice(0, limit);
}

/**
 * Busca notícias/conteúdos relacionados priorizando notícias reais
 * explícitas e artigos do Centro de Aprendizado (`relatedArticleSlugs`),
 * com fallback para o mock genérico de `discovery.ts`, garantindo que a
 * seção "Você também pode gostar de" nunca fique vazia.
 */
export function getRelatedNews(news: NewsArticle, limit = 3): DiscoveryItem[] {
  const byCategory = newsArticles
    .filter((n) => n.category === news.category && n.slug !== news.slug)
    .map((n): DiscoveryItem => ({
      id: n.slug,
      title: n.title,
      description: n.dek,
      href: `/noticias/${n.slug}`,
      tag: "Notícias",
      ctaLabel: "Ler notícia",
    }));

  const realItems = byCategory.slice(0, limit);

  if (realItems.length >= limit) return realItems;

  const fallback = homeDiscoveryItems
    .filter((item) => item.id !== news.discoveryExcludeId)
    .filter((item) => !realItems.some((r) => r.id === item.id))
    .slice(0, limit - realItems.length);

  return [...realItems, ...fallback];
}
