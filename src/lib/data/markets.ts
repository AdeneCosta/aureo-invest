import type { MarketAsset } from "@/lib/types/market";
import { fetchYahooQuotes, type YahooQuote } from "@/lib/services/yahoo-finance";
import { fetchCoinGeckoMarkets } from "@/lib/services/coingecko";
import { BCB_SERIES, fetchSgsLatest } from "@/lib/services/bcb-sgs";

/**
 * Gera uma série mock de sparkline determinística (sem Math.random puro)
 * para evitar mismatch de hidratação SSR/CSR. Usada como aproximação
 * visual para os grupos que não expõem série intraday gratuita (índices,
 * commodities, câmbio, juros) — ver docs/DATA-SOURCES.md.
 */
function buildSparkline(base: number, seed: number, points = 24): number[] {
  const series: number[] = [];
  let value = base;
  for (let i = 0; i < points; i += 1) {
    const wave = Math.sin((i + seed) * 0.7) * (base * 0.006);
    const drift = Math.cos((i + seed) * 0.35) * (base * 0.004);
    value = base + wave + drift;
    series.push(Number(value.toFixed(2)));
  }
  return series;
}

/**
 * Reamostra uma série (ex.: 168 pontos horários de 7 dias da CoinGecko)
 * para um número fixo de pontos, mantendo o formato de sparkline usado
 * pelos cards do painel.
 */
function resampleSeries(values: number[], points = 24): number[] {
  if (values.length === 0) return [];
  if (values.length <= points) return values.map((v) => Number(v.toFixed(2)));

  const step = values.length / points;
  const resampled: number[] = [];
  for (let i = 0; i < points; i += 1) {
    const value = values[Math.floor(i * step)];
    resampled.push(Number(value.toFixed(2)));
  }
  return resampled;
}

function formatVolumeAbbrev(value: number, prefix: string): string {
  if (!value) return "—";
  if (value >= 1_000_000_000) return `${prefix} ${(value / 1_000_000_000).toFixed(1)} bi`;
  if (value >= 1_000_000) return `${prefix} ${(value / 1_000_000).toFixed(1)} mi`;
  if (value >= 1_000) return `${prefix} ${(value / 1_000).toFixed(1)} mil`;
  return `${prefix} ${value.toFixed(0)}`;
}

interface MockAssetSeed extends Omit<MarketAsset, "sparkline"> {
  /** Símbolo usado na Yahoo Finance chart API, quando aplicável. */
  yahooSymbol?: string;
  /** Id usado na CoinGecko, quando aplicável. */
  coingeckoId?: string;
  /** Código da série SGS do Banco Central, quando aplicável. */
  sgsCodigo?: number;
  /** Prefixo de moeda usado ao formatar o volume abreviado. */
  volumePrefix?: string;
}

const seeds: MockAssetSeed[] = [
  {
    id: "ibovespa",
    symbol: "IBOV",
    name: "Ibovespa",
    category: "indice",
    currency: "BRL",
    price: 129842,
    changePercent: 0.87,
    changeAbsolute: 1122,
    high: 130210,
    low: 128530,
    volume: "R$ 18,4 bi",
    href: "/mercados/ibovespa",
    yahooSymbol: "^BVSP",
    volumePrefix: "R$",
  },
  {
    id: "ifix",
    symbol: "IFIX",
    name: "IFIX",
    category: "indice",
    currency: "BRL",
    price: 3412.5,
    changePercent: 0.34,
    changeAbsolute: 11.6,
    high: 3421.2,
    low: 3398.1,
    volume: "R$ 412 mi",
    href: "/mercados/ifix",
    // Sem símbolo Yahoo confiável para o IFIX isoladamente — mantido mock.
    volumePrefix: "R$",
  },
  {
    id: "nasdaq",
    symbol: "IXIC",
    name: "Nasdaq",
    category: "indice",
    currency: "USD",
    price: 18432.1,
    changePercent: -0.42,
    changeAbsolute: -77.8,
    high: 18560.4,
    low: 18390.2,
    volume: "US$ 92 bi",
    href: "/mercados/nasdaq",
    yahooSymbol: "^IXIC",
    volumePrefix: "US$",
  },
  {
    id: "dow-jones",
    symbol: "DJI",
    name: "Dow Jones",
    category: "indice",
    currency: "USD",
    price: 40211.3,
    changePercent: 0.21,
    changeAbsolute: 84.4,
    high: 40320.7,
    low: 40080.1,
    volume: "US$ 41 bi",
    href: "/mercados/dow-jones",
    yahooSymbol: "^DJI",
    volumePrefix: "US$",
  },
  {
    id: "sp500",
    symbol: "SPX",
    name: "S&P 500",
    category: "indice",
    currency: "USD",
    price: 5487.6,
    changePercent: 0.15,
    changeAbsolute: 8.2,
    high: 5502.9,
    low: 5461.3,
    volume: "US$ 68 bi",
    href: "/mercados/sp500",
    yahooSymbol: "^GSPC",
    volumePrefix: "US$",
  },
  {
    id: "dax",
    symbol: "DAX",
    name: "DAX",
    category: "indice",
    currency: "EUR",
    price: 18305.9,
    changePercent: -0.18,
    changeAbsolute: -33.1,
    high: 18402.5,
    low: 18244.7,
    volume: "€ 3,1 bi",
    href: "/mercados/dax",
    yahooSymbol: "^GDAXI",
    volumePrefix: "€",
  },
  {
    id: "nikkei",
    symbol: "N225",
    name: "Nikkei 225",
    category: "indice",
    currency: "JPY",
    price: 39112.4,
    changePercent: 0.62,
    changeAbsolute: 241.5,
    high: 39280.1,
    low: 38820.6,
    volume: "¥ 2,9 tri",
    href: "/mercados/nikkei",
    yahooSymbol: "^N225",
    volumePrefix: "¥",
  },
  {
    id: "bitcoin",
    symbol: "BTC",
    name: "Bitcoin",
    category: "cripto",
    currency: "USD",
    price: 67240,
    changePercent: 2.31,
    changeAbsolute: 1520,
    high: 68120,
    low: 65310,
    volume: "US$ 32 bi",
    href: "/criptomoedas/bitcoin",
    coingeckoId: "bitcoin",
    volumePrefix: "US$",
  },
  {
    id: "ethereum",
    symbol: "ETH",
    name: "Ethereum",
    category: "cripto",
    currency: "USD",
    price: 3512.4,
    changePercent: 1.44,
    changeAbsolute: 49.8,
    high: 3560.1,
    low: 3448.2,
    volume: "US$ 14 bi",
    href: "/criptomoedas/ethereum",
    coingeckoId: "ethereum",
    volumePrefix: "US$",
  },
  {
    id: "solana",
    symbol: "SOL",
    name: "Solana",
    category: "cripto",
    currency: "USD",
    price: 168.75,
    changePercent: 4.62,
    changeAbsolute: 7.46,
    high: 171.2,
    low: 159.8,
    volume: "US$ 3,2 bi",
    href: "/criptomoedas/solana",
    coingeckoId: "solana",
    volumePrefix: "US$",
  },
  {
    id: "bnb",
    symbol: "BNB",
    name: "BNB",
    category: "cripto",
    currency: "USD",
    price: 589.2,
    changePercent: -0.87,
    changeAbsolute: -5.16,
    high: 598.4,
    low: 583.1,
    volume: "US$ 1,1 bi",
    href: "/criptomoedas/bnb",
    coingeckoId: "binancecoin",
    volumePrefix: "US$",
  },
  {
    id: "xrp",
    symbol: "XRP",
    name: "XRP",
    category: "cripto",
    currency: "USD",
    price: 0.524,
    changePercent: 3.15,
    changeAbsolute: 0.016,
    high: 0.531,
    low: 0.501,
    volume: "US$ 1,4 bi",
    href: "/criptomoedas/xrp",
    coingeckoId: "ripple",
    volumePrefix: "US$",
  },
  {
    id: "ouro",
    symbol: "XAU",
    name: "Ouro",
    category: "commodity",
    currency: "USD",
    price: 2412.3,
    changePercent: 0.28,
    changeAbsolute: 6.7,
    high: 2418.9,
    low: 2398.5,
    volume: "US$ 21 bi",
    href: "/mercados/ouro",
    yahooSymbol: "GC=F",
    volumePrefix: "US$",
  },
  {
    id: "prata",
    symbol: "XAG",
    name: "Prata",
    category: "commodity",
    currency: "USD",
    price: 30.42,
    changePercent: -0.35,
    changeAbsolute: -0.11,
    high: 30.68,
    low: 30.11,
    volume: "US$ 4,2 bi",
    href: "/mercados/prata",
    yahooSymbol: "SI=F",
    volumePrefix: "US$",
  },
  {
    id: "petroleo",
    symbol: "WTI",
    name: "Petróleo",
    category: "commodity",
    currency: "USD",
    price: 78.65,
    changePercent: 1.02,
    changeAbsolute: 0.79,
    high: 79.4,
    low: 77.2,
    volume: "US$ 12 bi",
    href: "/mercados/petroleo",
    yahooSymbol: "CL=F",
    volumePrefix: "US$",
  },
  {
    id: "dolar",
    symbol: "USD/BRL",
    name: "Dólar",
    category: "moeda",
    currency: "BRL",
    price: 5.42,
    changePercent: -0.22,
    changeAbsolute: -0.012,
    high: 5.45,
    low: 5.4,
    volume: "R$ 6,1 bi",
    href: "/mercados/dolar",
    yahooSymbol: "USDBRL=X",
    volumePrefix: "R$",
  },
  {
    id: "euro",
    symbol: "EUR/BRL",
    name: "Euro",
    category: "moeda",
    currency: "BRL",
    price: 5.87,
    changePercent: 0.11,
    changeAbsolute: 0.006,
    high: 5.9,
    low: 5.84,
    volume: "R$ 2,4 bi",
    href: "/mercados/euro",
    yahooSymbol: "EURBRL=X",
    volumePrefix: "R$",
  },
  {
    id: "selic",
    symbol: "SELIC",
    name: "Selic",
    category: "juros",
    currency: "BRL",
    price: 10.5,
    changePercent: 0,
    changeAbsolute: 0,
    high: 10.5,
    low: 10.5,
    volume: "—",
    href: "/mercados/selic",
    sgsCodigo: BCB_SERIES.selicMeta,
  },
  {
    id: "ipca",
    symbol: "IPCA",
    name: "IPCA",
    category: "juros",
    currency: "BRL",
    price: 4.23,
    changePercent: 0.08,
    changeAbsolute: 0.03,
    high: 4.28,
    low: 4.15,
    volume: "—",
    href: "/mercados/ipca",
    sgsCodigo: BCB_SERIES.ipca12Meses,
  },
  {
    id: "cdi",
    symbol: "CDI",
    name: "CDI",
    category: "juros",
    currency: "BRL",
    price: 10.4,
    changePercent: 0,
    changeAbsolute: 0,
    high: 10.4,
    low: 10.4,
    volume: "—",
    href: "/mercados/cdi",
    sgsCodigo: BCB_SERIES.cdiAnualizado,
  },
];

export const marketAssets: MarketAsset[] = seeds.map((asset, index) => ({
  id: asset.id,
  symbol: asset.symbol,
  name: asset.name,
  category: asset.category,
  currency: asset.currency,
  price: asset.price,
  changePercent: asset.changePercent,
  changeAbsolute: asset.changeAbsolute,
  high: asset.high,
  low: asset.low,
  volume: asset.volume,
  href: asset.href,
  sparkline: buildSparkline(asset.price, index + 1),
}));

/**
 * Busca os dados de mercado combinando APIs públicas gratuitas (Yahoo
 * Finance chart API, CoinGecko, Banco Central SGS) com fallback individual
 * por ativo para os valores mock sempre que a API real falhar (rede,
 * timeout, rate-limit) — nunca quebra a página. Ver docs/DATA-SOURCES.md
 * para detalhes de cada fonte e suas limitações conhecidas.
 */
export async function getMarketData(): Promise<MarketAsset[]> {
  const yahooSymbols = seeds
    .filter((s): s is MockAssetSeed & { yahooSymbol: string } => Boolean(s.yahooSymbol))
    .map((s) => s.yahooSymbol);

  const coingeckoIds = seeds
    .filter((s): s is MockAssetSeed & { coingeckoId: string } => Boolean(s.coingeckoId))
    .map((s) => s.coingeckoId);

  const sgsCodigos = seeds
    .filter((s): s is MockAssetSeed & { sgsCodigo: number } => Boolean(s.sgsCodigo))
    .map((s) => s.sgsCodigo);

  const [yahooResults, coingeckoResults, sgsResults] = await Promise.allSettled([
    fetchYahooQuotes(yahooSymbols),
    fetchCoinGeckoMarkets(coingeckoIds),
    Promise.all(
      sgsCodigos.map(async (codigo) => ({ codigo, reading: await fetchSgsLatest(codigo) }))
    ),
  ]);

  const yahooMap: Record<string, YahooQuote | null> =
    yahooResults.status === "fulfilled" ? yahooResults.value : {};

  const coingeckoMap =
    coingeckoResults.status === "fulfilled" ? coingeckoResults.value : null;

  const sgsMap = new Map<number, { latest: { value: number }; previous: { value: number } | null } | null>();
  if (sgsResults.status === "fulfilled") {
    for (const entry of sgsResults.value) {
      sgsMap.set(entry.codigo, entry.reading);
    }
  }

  return seeds.map((seed, index) => {
    const fallback = marketAssets[index];

    if (seed.yahooSymbol) {
      const quote = yahooMap[seed.yahooSymbol];
      if (quote) {
        const changeAbsolute = quote.price - quote.previousClose;
        const changePercent =
          quote.previousClose !== 0 ? (changeAbsolute / quote.previousClose) * 100 : 0;
        return {
          id: seed.id,
          symbol: seed.symbol,
          name: seed.name,
          category: seed.category,
          currency: seed.currency,
          price: Number(quote.price.toFixed(4)),
          changePercent: Number(changePercent.toFixed(2)),
          changeAbsolute: Number(changeAbsolute.toFixed(4)),
          high: quote.dayHigh,
          low: quote.dayLow,
          volume:
            quote.volume > 0
              ? formatVolumeAbbrev(quote.volume, seed.volumePrefix ?? "")
              : seed.volume,
          href: seed.href,
          sparkline: buildSparkline(quote.price, index + 1),
        };
      }
      return fallback;
    }

    if (seed.coingeckoId) {
      const market = coingeckoMap?.[seed.coingeckoId];
      if (market) {
        return {
          id: seed.id,
          symbol: seed.symbol,
          name: seed.name,
          category: seed.category,
          currency: seed.currency,
          price: market.currentPrice,
          changePercent: Number(market.changePercent24h.toFixed(2)),
          changeAbsolute: Number(
            (market.currentPrice - market.currentPrice / (1 + market.changePercent24h / 100)).toFixed(4)
          ),
          high: market.high24h,
          low: market.low24h,
          volume: formatVolumeAbbrev(market.totalVolume, seed.volumePrefix ?? ""),
          href: seed.href,
          sparkline:
            market.sparkline7d.length > 0
              ? resampleSeries(market.sparkline7d, 24)
              : buildSparkline(market.currentPrice, index + 1),
        };
      }
      return fallback;
    }

    if (seed.sgsCodigo) {
      const reading = sgsMap.get(seed.sgsCodigo);
      if (reading) {
        const { latest, previous } = reading;
        const changeAbsolute = previous ? latest.value - previous.value : 0;
        return {
          id: seed.id,
          symbol: seed.symbol,
          name: seed.name,
          category: seed.category,
          currency: seed.currency,
          price: latest.value,
          changePercent: Number(changeAbsolute.toFixed(2)),
          changeAbsolute: Number(changeAbsolute.toFixed(2)),
          high: latest.value,
          low: latest.value,
          volume: seed.volume,
          href: seed.href,
          sparkline: buildSparkline(latest.value, index + 1),
        };
      }
      return fallback;
    }

    return fallback;
  });
}
