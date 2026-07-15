import type {
  AssetDetail,
  AssetDetailCategory,
  ChartPeriod,
  PriceSeries,
} from "@/lib/types/asset-detail";
import { fetchYahooQuote } from "@/lib/services/yahoo-finance";
import { fetchCoinGeckoMarkets } from "@/lib/services/coingecko";

/**
 * Gera uma série de preços determinística (sem Math.random puro) para
 * cada período de gráfico, evitando mismatch de hidratação SSR/CSR.
 * Nas próximas fases, substituir por dados históricos reais de API.
 */
function buildSeries(base: number, seed: number, points: number, labels: string[]): PriceSeries {
  const values: number[] = [];
  for (let i = 0; i < points; i += 1) {
    const wave = Math.sin((i + seed) * 0.55) * (base * 0.02);
    const drift = Math.cos((i + seed) * 0.28) * (base * 0.015);
    const trend = (i / points) * base * 0.03 * Math.sin(seed);
    values.push(Number((base + wave + drift + trend).toFixed(2)));
  }
  return { labels, values };
}

function buildPriceHistory(base: number, seed: number): Record<ChartPeriod, PriceSeries> {
  const hours = Array.from({ length: 24 }, (_, i) => `${i}h`);
  const days = Array.from({ length: 30 }, (_, i) => `${i + 1}`);
  const months = [
    "Jan", "Fev", "Mar", "Abr", "Mai", "Jun",
    "Jul", "Ago", "Set", "Out", "Nov", "Dez",
  ];
  const years = Array.from({ length: 8 }, (_, i) => `${2019 + i}`);

  return {
    "1D": buildSeries(base, seed, 24, hours),
    "1M": buildSeries(base, seed + 1, 30, days),
    "1A": buildSeries(base, seed + 2, 12, months),
    MAX: buildSeries(base * 0.4, seed + 3, 8, years),
  };
}

const petr4: AssetDetail = {
  id: "petr4",
  symbol: "PETR4",
  name: "Petrobras PN",
  category: "acao",
  tagline: "A maior estatal de energia do Brasil — e uma das ações mais negociadas da bolsa.",
  currency: "BRL",
  price: 38.42,
  changePercent: 1.24,
  changeAbsolute: 0.47,
  high52w: 42.1,
  low52w: 29.85,
  volume: "R$ 2,1 bi",
  priceHistory: buildPriceHistory(38.42, 3),
  summary:
    "PETR4 é a ação preferencial da Petrobras, a maior empresa de energia do Brasil e uma das maiores petrolíferas do mundo. É historicamente uma das ações mais líquidas e mais pagadoras de dividendos da B3, o que a torna referência tanto para investidores que buscam renda quanto para quem acompanha o Ibovespa — a Petrobras costuma ter um dos maiores pesos do índice.",
  whatIsIt:
    "A Petrobras (Petróleo Brasileiro S.A.) é uma sociedade de economia mista: o governo federal é o acionista controlador, mas a empresa tem ações negociadas livremente na bolsa. PETR4 são as ações preferenciais — dão prioridade no recebimento de dividendos, mas normalmente não conferem direito a voto em assembleias, ao contrário das ações ordinárias (PETR3).",
  howItWorks:
    "A Petrobras atua em toda a cadeia do petróleo e gás: exploração e produção (a maior parte do lucro vem daqui, especialmente do pré-sal), refino, transporte e distribuição de derivados como gasolina, diesel e gás natural. O resultado da empresa é fortemente influenciado pelo preço internacional do petróleo (Brent), pela taxa de câmbio (receitas em dólar, muitos custos em real) e pela política de preços praticada nas refinarias — um tema historicamente sensível por envolver decisões políticas do governo controlador.",
  history:
    "Fundada em 1953 pelo governo brasileiro sob o lema \"O petróleo é nosso\", a Petrobras nasceu como monopólio estatal do setor. Ao longo das décadas se tornou uma das maiores empresas de energia do mundo, com destaque para o desenvolvimento de tecnologia própria de exploração em águas ultraprofundas — essencial para explorar as reservas do pré-sal, descobertas a partir de 2006 na costa do Rio de Janeiro e São Paulo, hoje responsáveis pela maior parte da produção da empresa.",
  howToInvest:
    "PETR4 pode ser comprada diretamente por meio de uma corretora de valores, com o dinheiro sendo usado para adquirir ações no pregão da B3 (ticker PETR4, lote padrão de 1 ação desde a fragmentação). Também é possível ter exposição indireta via ETFs que replicam o Ibovespa (como BOVA11), já que a Petrobras tem peso relevante no índice, ou via fundos de ações que incluem a empresa em carteira.",
  advantages: [
    "Histórico de dividend yield elevado, especialmente em anos de petróleo valorizado",
    "Alta liquidez: fácil comprar e vender grandes volumes sem grande impacto no preço",
    "Acesso a reservas de pré-sal de baixo custo de extração comparado a outras petrolíferas globais",
    "Peso relevante no Ibovespa, o que a torna referência para o mercado brasileiro como um todo",
  ],
  risks: [
    "Interferência política: como o governo é o controlador, decisões sobre preços de combustíveis e investimentos podem responder a pressões políticas, não apenas a lógica de mercado",
    "Forte exposição ao preço do petróleo (Brent) e à taxa de câmbio, ambos fora do controle da empresa",
    "Risco regulatório e de governança, historicamente refletido em episódios como a Lava Jato",
    "Ciclos de investimento pesados (plataformas, exploração) que podem pressionar o caixa e os dividendos",
  ],
  relatedNews: [
    {
      title: "Petrobras anuncia novo plano de investimentos para o pré-sal",
      summary:
        "Companhia detalha aportes previstos para os próximos cinco anos, com foco em manter a produção nas bacias de Santos e Campos.",
      date: "há 3 dias",
      href: "/noticias/petrobras-plano-investimentos-pre-sal",
    },
    {
      title: "Preço do Brent oscila com tensões geopolíticas",
      summary:
        "Analistas monitoram impacto da variação do petróleo internacional sobre a política de preços da estatal.",
      date: "há 5 dias",
      href: "/noticias/preco-brent-tensoes-geopoliticas",
    },
    {
      title: "Dividendos da Petrobras: o que esperar no próximo balanço",
      summary:
        "Mercado especula sobre política de distribuição de proventos após resultado trimestral.",
      date: "há 1 semana",
      href: "/noticias/dividendos-petrobras-proximo-balanco",
    },
  ],
  faq: [
    {
      question: "Qual a diferença entre PETR3 e PETR4?",
      answer:
        "PETR3 são ações ordinárias, que dão direito a voto em assembleias. PETR4 são ações preferenciais, sem direito a voto (na maioria dos casos), mas com prioridade no recebimento de dividendos. PETR4 costuma ter maior liquidez.",
    },
    {
      question: "A Petrobras paga dividendos com frequência?",
      answer:
        "Sim, historicamente a Petrobras é uma das maiores pagadoras de dividendos da bolsa brasileira, com distribuições recorrentes ao longo do ano — mas o valor varia bastante conforme o lucro e a política de distribuição vigente.",
    },
    {
      question: "Por que o preço do petróleo afeta tanto a ação?",
      answer:
        "Boa parte da receita da Petrobras vem da venda de petróleo e derivados. Quando o preço internacional (Brent) sobe, a margem da empresa tende a melhorar; quando cai, o lucro pode ser pressionado — mesmo que os custos operacionais não mudem.",
    },
  ],
  keyEvents: [
    {
      date: "2006",
      title: "Descoberta do pré-sal",
      description: "Anúncio das primeiras descobertas de petróleo na camada pré-sal, mudando o perfil de reservas da empresa.",
    },
    {
      date: "2014-2016",
      title: "Operação Lava Jato",
      description: "Investigação de corrupção que afetou fortemente a governança e o valor de mercado da companhia.",
    },
    {
      date: "2019",
      title: "Venda de refinarias",
      description: "Início do processo de desinvestimento em ativos de refino, parte da estratégia de foco em exploração e produção.",
    },
  ],
  funFacts: [
    "A Petrobras foi uma das primeiras empresas do mundo a desenvolver tecnologia de exploração em águas ultraprofundas, hoje referência global.",
    "O lema \"O petróleo é nosso\" surgiu de uma campanha popular nos anos 1950 que resultou na criação da estatal.",
    "Em alguns anos, os dividendos pagos pela Petrobras superaram o dividend yield médio de fundos imobiliários.",
  ],
  discoveryExcludeId: "acoes-dividendos",
};

const bitcoin: AssetDetail = {
  id: "bitcoin",
  symbol: "BTC",
  name: "Bitcoin",
  category: "cripto",
  tagline: "A primeira criptomoeda do mundo — dinheiro digital sem banco central por trás.",
  currency: "USD",
  price: 67240,
  changePercent: 2.31,
  changeAbsolute: 1520,
  high52w: 73800,
  low52w: 38500,
  volume: "US$ 32 bi",
  priceHistory: buildPriceHistory(67240, 7),
  summary:
    "Bitcoin é a primeira e maior criptomoeda por valor de mercado, criada em 2009 por um autor (ou grupo) sob o pseudônimo Satoshi Nakamoto. Funciona como uma rede descentralizada de pagamentos e reserva de valor, sem depender de bancos ou governos para validar transações. É conhecido tanto pelo potencial de valorização quanto pela alta volatilidade.",
  whatIsIt:
    "Bitcoin é uma moeda digital que existe apenas em formato eletrônico, registrada em um livro contábil público e distribuído chamado blockchain. Diferente do real ou do dólar, não é emitido por nenhum banco central: novas unidades são criadas por um processo chamado mineração, e o total que existirá um dia é limitado a 21 milhões de unidades — o que faz do Bitcoin um ativo de oferta programada e previsível.",
  howItWorks:
    "Cada transação de Bitcoin é verificada por uma rede global de computadores (mineradores) que competem para resolver problemas matemáticos complexos, em um processo chamado prova de trabalho (proof of work). Quem resolve primeiro adiciona um novo bloco de transações à blockchain e recebe uma recompensa em Bitcoin recém-criado. Esse mecanismo garante que ninguém possa alterar o histórico de transações sem refazer todo o trabalho computacional da rede — daí vem a segurança do sistema.",
  history:
    "O Bitcoin foi apresentado em 2008, em um documento técnico (whitepaper) publicado por Satoshi Nakamoto, cuja identidade real nunca foi confirmada. A rede entrou em operação em janeiro de 2009, com o primeiro bloco minerado (o \"bloco gênese\"). Desde então, passou de um experimento entre entusiastas de criptografia a um ativo negociado globalmente, com adoção por empresas, fundos de investimento e, em alguns países, até como moeda de curso legal.",
  howToInvest:
    "É possível comprar Bitcoin em corretoras de criptomoedas (exchanges) usando reais ou outras moedas, guardando os ativos na própria exchange ou transferindo para uma carteira digital (wallet) sob controle do investidor. Também existem formas indiretas de exposição, como ETFs de Bitcoin negociados em bolsas tradicionais, que permitem investir sem lidar diretamente com chaves privadas ou carteiras cripto.",
  advantages: [
    "Oferta limitada e previsível (21 milhões de unidades), ao contrário de moedas tradicionais que podem ser emitidas sem limite",
    "Rede descentralizada, sem depender de um único governo ou instituição para funcionar",
    "Alta liquidez global e negociação 24 horas por dia, todos os dias",
    "Histórico de valorização expressiva em ciclos de longo prazo, apesar da volatilidade",
  ],
  risks: [
    "Volatilidade extrema: variações de dois dígitos percentuais em poucos dias não são raras",
    "Risco de custódia: perder a chave privada de uma carteira significa perder o acesso aos fundos permanentemente",
    "Incerteza regulatória: leis sobre criptomoedas ainda mudam bastante entre países",
    "Sem lastro em fluxo de caixa ou lucro, como uma ação — o valor depende inteiramente da demanda de mercado",
  ],
  relatedNews: [
    {
      title: "ETFs de Bitcoin batem novo recorde de captação",
      summary: "Fundos negociados em bolsa que replicam o preço do Bitcoin atraem volume recorde de investidores institucionais.",
      date: "há 2 dias",
      href: "/noticias/etfs-bitcoin-recorde-captacao",
    },
    {
      title: "Halving do Bitcoin: o que muda na oferta da moeda",
      summary: "Evento que corta pela metade a recompensa de mineração volta a ser discutido pelo mercado.",
      date: "há 6 dias",
      href: "/noticias/halving-bitcoin-oferta",
    },
    {
      title: "Mais países discutem regulação de criptoativos",
      summary: "Órgãos reguladores avançam em propostas de enquadramento legal para exchanges e custodiantes.",
      date: "há 1 semana",
      href: "/noticias/regulacao-criptoativos-paises",
    },
  ],
  faq: [
    {
      question: "Existe um limite de Bitcoins que podem ser criados?",
      answer:
        "Sim. O protocolo do Bitcoin define um limite fixo de 21 milhões de unidades. A emissão de novas moedas diminui com o tempo através do halving, até que o limite seja atingido, previsto para acontecer por volta de 2140.",
    },
    {
      question: "O que é o halving?",
      answer:
        "É um evento programado que ocorre aproximadamente a cada quatro anos, reduzindo à metade a recompensa paga aos mineradores por bloco validado. Isso diminui o ritmo de criação de novos Bitcoins ao longo do tempo.",
    },
    {
      question: "Preciso comprar um Bitcoin inteiro?",
      answer:
        "Não. O Bitcoin é divisível em unidades muito menores, chamadas satoshis (1 BTC = 100 milhões de satoshis), permitindo comprar frações pequenas de acordo com o valor que o investidor quiser aportar.",
    },
  ],
  keyEvents: [
    {
      date: "2009",
      title: "Bloco gênese",
      description: "Primeiro bloco da blockchain do Bitcoin é minerado, marcando o início oficial da rede.",
    },
    {
      date: "2017",
      title: "Primeira grande alta especulativa",
      description: "Bitcoin se aproxima de US$ 20 mil por unidade, ganhando atenção do público em geral pela primeira vez.",
    },
    {
      date: "2024",
      title: "Aprovação de ETFs de Bitcoin nos EUA",
      description: "Reguladores americanos aprovam fundos negociados em bolsa que replicam o preço do Bitcoin, ampliando o acesso institucional.",
    },
  ],
  funFacts: [
    "A menor fração de Bitcoin é chamada de \"satoshi\", em homenagem ao criador pseudônimo da moeda.",
    "Estima-se que uma parcela significativa dos Bitcoins já minerados esteja perdida para sempre, em carteiras cujas chaves foram esquecidas.",
    "A primeira transação comercial conhecida com Bitcoin foi a compra de duas pizzas, em 2010, por 10.000 BTC — hoje um valor bilionário.",
  ],
  discoveryExcludeId: "bitcoin-motor",
};

const tesouroSelic: AssetDetail = {
  id: "tesouro-selic",
  symbol: "LFT",
  name: "Tesouro Selic",
  category: "renda-fixa",
  tagline: "O título público mais indicado para reserva de emergência — liquidez diária e baixo risco.",
  currency: "BRL",
  price: 100,
  changePercent: 0.04,
  changeAbsolute: 0.04,
  high52w: 100.9,
  low52w: 98.7,
  volume: "—",
  priceHistory: buildPriceHistory(100, 11),
  summary:
    "O Tesouro Selic (nome técnico: LFT — Letra Financeira do Tesouro) é um título público pós-fixado, cuja rentabilidade acompanha a taxa Selic, a taxa básica de juros da economia brasileira. É considerado um dos investimentos de menor risco do país, por ser garantido pelo Tesouro Nacional, e é amplamente recomendado para reserva de emergência por combinar segurança com liquidez diária.",
  whatIsIt:
    "É um título de dívida emitido pelo governo federal para se financiar: ao comprar um Tesouro Selic, o investidor está, na prática, emprestando dinheiro ao governo em troca do pagamento de juros equivalentes à Selic ao longo do tempo. Diferente de ações, não há oscilação ligada a resultado de empresas — a rentabilidade é definida pela política monetária do Banco Central.",
  howItWorks:
    "O valor do título é corrigido diariamente pela variação da taxa Selic (mais uma pequena taxa de ágio ou deságio, geralmente próxima de zero). Como a Selic é a referência para praticamente todos os juros da economia, o Tesouro Selic tende a ter preço estável e pouca oscilação — ao contrário de títulos prefixados ou atrelados à inflação (Tesouro IPCA+), que sofrem mais com a marcação a mercado quando as expectativas de juros mudam.",
  history:
    "O Tesouro Selic é negociado desde 2002 através do programa Tesouro Direto, criado pelo Tesouro Nacional em parceria com a B3 para permitir que pessoas físicas comprem títulos públicos diretamente pela internet, sem precisar de grandes volumes mínimos. Antes disso, o acesso a títulos públicos era restrito principalmente a investidores institucionais.",
  howToInvest:
    "A compra é feita pelo próprio site do Tesouro Direto ou pela plataforma de qualquer corretora habilitada, com aporte mínimo geralmente próximo de R$ 100 (uma fração do título). O investimento tem liquidez diária: é possível solicitar o resgate a qualquer momento, com o valor sendo pago em até um dia útil, o que o torna especialmente adequado para guardar dinheiro que pode ser necessário rapidamente.",
  advantages: [
    "Baixíssimo risco de crédito: garantido pelo Tesouro Nacional, considerado o credor mais seguro do país",
    "Liquidez diária, com resgate rápido — ideal para reserva de emergência",
    "Baixa volatilidade de preço, mesmo em cenários de mudança nas expectativas de juros",
    "Aporte inicial acessível, a partir de fração de título",
  ],
  risks: [
    "Rentabilidade real (acima da inflação) pode ser baixa em períodos de Selic reduzida",
    "Incidência de Imposto de Renda regressivo e taxa de custódia da B3, que reduzem o rendimento líquido",
    "Risco soberano: embora muito baixo, não é zero — depende da capacidade de pagamento do governo",
    "Pode ter rentabilidade inferior a outras opções de renda fixa privada (CDB, LCI/LCA) com prazos e riscos maiores",
  ],
  relatedNews: [
    {
      title: "Copom decide novo patamar da taxa Selic",
      summary: "Comitê de Política Monetária define novo valor da taxa básica de juros, impactando diretamente a rentabilidade do título.",
      date: "há 4 dias",
      href: "/noticias/copom-decisao-taxa-selic",
    },
    {
      title: "Tesouro Direto atinge novo recorde de investidores pessoa física",
      summary: "Programa completa mais um ano com número crescente de pequenos investidores buscando segurança e liquidez.",
      date: "há 1 semana",
      href: "/noticias/tesouro-direto-recorde-investidores",
    },
    {
      title: "Reserva de emergência: quanto guardar e onde investir",
      summary: "Especialistas reforçam recomendação de manter reserva em ativos de alta liquidez, como o Tesouro Selic.",
      date: "há 2 semanas",
      href: "/noticias/reserva-emergencia-onde-investir",
    },
  ],
  faq: [
    {
      question: "O Tesouro Selic pode perder valor?",
      answer:
        "É extremamente raro, mas tecnicamente possível em prazos muito curtos por causa de pequenas taxas de ágio/deságio na marcação a mercado. Na prática, é considerado o investimento de menor volatilidade de preço da renda fixa brasileira.",
    },
    {
      question: "Qual a diferença entre Tesouro Selic e CDB?",
      answer:
        "O Tesouro Selic é emitido pelo governo federal; o CDB é emitido por bancos, com risco de crédito da instituição financeira (protegido pelo FGC até R$ 250 mil). O Tesouro Selic costuma ser preferido para reserva de emergência pela segurança e liquidez diária garantidas.",
    },
    {
      question: "Tem taxa para investir no Tesouro Selic?",
      answer:
        "Há uma taxa de custódia cobrada pela B3 (atualmente isenta até um determinado limite de investimento) e a incidência de Imposto de Renda regressivo sobre o rendimento, que diminui conforme o prazo de aplicação aumenta.",
    },
  ],
  keyEvents: [
    {
      date: "2002",
      title: "Criação do Tesouro Direto",
      description: "Programa é lançado permitindo que pessoas físicas comprem títulos públicos diretamente pela internet.",
    },
    {
      date: "2020",
      title: "Selic na mínima histórica",
      description: "Taxa básica de juros chega a 2% ao ano, reduzindo temporariamente a rentabilidade nominal do título.",
    },
    {
      date: "2022",
      title: "Ciclo de alta de juros",
      description: "Selic sobe significativamente para conter a inflação, elevando a atratividade do Tesouro Selic.",
    },
  ],
  funFacts: [
    "O nome técnico do Tesouro Selic é LFT (Letra Financeira do Tesouro), mas o nome popular \"Tesouro Selic\" é o que aparece nas plataformas de investimento.",
    "É um dos poucos investimentos de renda fixa cujo preço praticamente não cai mesmo quando as expectativas de juros futuros mudam bruscamente.",
    "Muitos assessores financeiros recomendam o Tesouro Selic como o primeiro investimento da vida de uma pessoa, antes mesmo de ações ou fundos.",
  ],
  discoveryExcludeId: "renda-fixa-risco",
};

const assetDetailsByCategory: Record<AssetDetailCategory, Record<string, AssetDetail>> = {
  acao: { petr4 },
  cripto: { bitcoin },
  "renda-fixa": { "tesouro-selic": tesouroSelic },
};

/**
 * Busca o conteúdo completo de um ativo pelo slug/categoria. Retorna
 * undefined quando o ativo ainda não tem página completa implementada —
 * nesse caso a rota deve cair de volta no PlaceholderDetailPage.
 */
export function getAssetDetail(
  category: AssetDetailCategory,
  slug: string
): AssetDetail | undefined {
  return assetDetailsByCategory[category]?.[slug.toLowerCase()];
}

/** Mapa de símbolo Yahoo Finance para os ativos-ação já implementados. */
const yahooSymbolBySlug: Record<string, string> = {
  petr4: "PETR4.SA",
};

/** Mapa de id CoinGecko para os ativos-cripto já implementados. */
const coingeckoIdBySlug: Record<string, string> = {
  bitcoin: "bitcoin",
};

/**
 * Busca o conteúdo completo de um ativo (mesmo conteúdo editorial de
 * `getAssetDetail`) e sobrepõe os campos de preço/variação/faixa com dados
 * reais obtidos via API pública gratuita, quando disponível para aquele
 * ativo (hoje: PETR4 via Yahoo Finance, Bitcoin via CoinGecko — ver
 * docs/DATA-SOURCES.md). Em caso de falha de rede/API, o conteúdo mock
 * original é preservado sem quebrar a página.
 */
export async function getAssetDetailWithLiveData(
  category: AssetDetailCategory,
  slug: string
): Promise<AssetDetail | undefined> {
  const asset = getAssetDetail(category, slug);
  if (!asset) return undefined;

  const normalizedSlug = slug.toLowerCase();

  const yahooSymbol = category === "acao" ? yahooSymbolBySlug[normalizedSlug] : undefined;
  if (yahooSymbol) {
    const quote = await fetchYahooQuote(yahooSymbol);
    if (quote) {
      const changeAbsolute = quote.price - quote.previousClose;
      const changePercent =
        quote.previousClose !== 0 ? (changeAbsolute / quote.previousClose) * 100 : 0;
      return {
        ...asset,
        price: Number(quote.price.toFixed(2)),
        changePercent: Number(changePercent.toFixed(2)),
        changeAbsolute: Number(changeAbsolute.toFixed(2)),
        high52w: quote.fiftyTwoWeekHigh,
        low52w: quote.fiftyTwoWeekLow,
      };
    }
    return asset;
  }

  const coingeckoId = category === "cripto" ? coingeckoIdBySlug[normalizedSlug] : undefined;
  if (coingeckoId) {
    const markets = await fetchCoinGeckoMarkets([coingeckoId]);
    const market = markets?.[coingeckoId];
    if (market) {
      const changeAbsolute =
        market.currentPrice - market.currentPrice / (1 + market.changePercent24h / 100);
      return {
        ...asset,
        price: Number(market.currentPrice.toFixed(2)),
        changePercent: Number(market.changePercent24h.toFixed(2)),
        changeAbsolute: Number(changeAbsolute.toFixed(2)),
        high52w: Math.max(asset.high52w, market.high24h),
        low52w: Math.min(asset.low52w, market.low24h),
      };
    }
    return asset;
  }

  return asset;
}
