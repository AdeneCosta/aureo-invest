/**
 * Camada de integração com a API de charts do Yahoo Finance.
 *
 * ATENÇÃO: este é um endpoint não-oficial e não documentado publicamente
 * pela Yahoo. Funciona hoje sem necessidade de chave/cadastro, mas pode
 * sofrer rate-limit informal ou mudar de comportamento sem aviso prévio.
 * Por isso toda chamada aqui é protegida por timeout + try/catch e nunca
 * lança exceção — em qualquer falha, retorna `null` para que a camada de
 * dados (lib/data/markets.ts, lib/data/asset-details.ts) decida o fallback
 * (valor mock) sem quebrar a página.
 *
 * Cobre: índices (Ibovespa, IFIX, Nasdaq, Dow Jones, S&P 500, DAX, Nikkei),
 * commodities (ouro, prata, petróleo), câmbio (USD/BRL, EUR/BRL) e ações
 * individuais (ex.: PETR4.SA).
 */

export interface YahooQuote {
  symbol: string;
  price: number;
  previousClose: number;
  dayHigh: number;
  dayLow: number;
  fiftyTwoWeekHigh: number;
  fiftyTwoWeekLow: number;
  volume: number;
  currency: string;
}

interface YahooChartResponse {
  chart?: {
    result?:
      | Array<{
          meta?: {
            currency?: string;
            regularMarketPrice?: number;
            chartPreviousClose?: number;
            previousClose?: number;
            regularMarketDayHigh?: number;
            regularMarketDayLow?: number;
            fiftyTwoWeekHigh?: number;
            fiftyTwoWeekLow?: number;
            regularMarketVolume?: number;
          };
        }>
      | null;
    error?: unknown;
  };
}

const YAHOO_CHART_BASE = "https://query1.finance.yahoo.com/v8/finance/chart";

/**
 * Busca a cotação atual de um símbolo no formato usado pelo Yahoo Finance
 * (ex.: "^BVSP", "PETR4.SA", "GC=F", "USDBRL=X"). Retorna `null` em caso de
 * qualquer erro de rede, timeout, ou resposta inesperada.
 */
export async function fetchYahooQuote(symbol: string): Promise<YahooQuote | null> {
  try {
    const url = `${YAHOO_CHART_BASE}/${encodeURIComponent(symbol)}?range=1d&interval=1d`;
    const res = await fetch(url, {
      signal: AbortSignal.timeout(5000),
      next: { revalidate: 60 },
      headers: {
        // Alguns proxies/CDNs da Yahoo exigem um User-Agent de navegador.
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
      },
    });

    if (!res.ok) return null;

    const json = (await res.json()) as YahooChartResponse;
    const result = json.chart?.result?.[0];
    const meta = result?.meta;

    if (!meta || typeof meta.regularMarketPrice !== "number") {
      return null;
    }

    const previousClose =
      meta.chartPreviousClose ?? meta.previousClose ?? meta.regularMarketPrice;

    return {
      symbol,
      price: meta.regularMarketPrice,
      previousClose,
      dayHigh: meta.regularMarketDayHigh ?? meta.regularMarketPrice,
      dayLow: meta.regularMarketDayLow ?? meta.regularMarketPrice,
      fiftyTwoWeekHigh: meta.fiftyTwoWeekHigh ?? meta.regularMarketPrice,
      fiftyTwoWeekLow: meta.fiftyTwoWeekLow ?? meta.regularMarketPrice,
      volume: meta.regularMarketVolume ?? 0,
      currency: meta.currency ?? "USD",
    };
  } catch {
    return null;
  }
}

/**
 * Busca várias cotações em paralelo. Usa `Promise.allSettled` para que a
 * falha de um símbolo não afete os demais.
 */
export async function fetchYahooQuotes(
  symbols: string[]
): Promise<Record<string, YahooQuote | null>> {
  const results = await Promise.allSettled(symbols.map((symbol) => fetchYahooQuote(symbol)));

  const map: Record<string, YahooQuote | null> = {};
  results.forEach((result, index) => {
    map[symbols[index]] = result.status === "fulfilled" ? result.value : null;
  });
  return map;
}
