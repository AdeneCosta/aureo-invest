/**
 * Camada de integração com a API pública gratuita da CoinGecko
 * (`/coins/markets`). Não exige chave/cadastro no tier básico, mas possui
 * rate-limit informal (aproximadamente 10-30 requisições/minuto por IP).
 *
 * Cobre: Bitcoin, Ethereum, Solana, BNB (binancecoin) e XRP (ripple) — as
 * 5 criptomoedas do painel de mercado da Home e das páginas de ativo
 * cripto (ex.: Bitcoin).
 *
 * Nunca lança exceção: em qualquer falha (rede, timeout, rate-limit HTTP
 * 429, resposta inesperada), retorna `null` para que a camada de dados
 * decida o fallback (valores mock).
 */

export interface CoinGeckoMarket {
  id: string;
  symbol: string;
  currentPrice: number;
  changePercent24h: number;
  high24h: number;
  low24h: number;
  totalVolume: number;
  sparkline7d: number[];
}

interface CoinGeckoMarketsResponseItem {
  id: string;
  symbol: string;
  current_price: number;
  price_change_percentage_24h: number | null;
  high_24h: number | null;
  low_24h: number | null;
  total_volume: number | null;
  sparkline_in_7d?: { price?: number[] };
}

const COINGECKO_MARKETS_URL = "https://api.coingecko.com/api/v3/coins/markets";

/**
 * Busca, em uma única chamada, os dados de mercado para os ids fornecidos
 * (ex.: ["bitcoin", "ethereum", "solana", "binancecoin", "ripple"]).
 * Retorna um mapa `id -> CoinGeckoMarket`, ou `null` se a chamada falhar
 * por completo.
 */
export async function fetchCoinGeckoMarkets(
  ids: string[]
): Promise<Record<string, CoinGeckoMarket> | null> {
  try {
    const url = `${COINGECKO_MARKETS_URL}?vs_currency=usd&ids=${ids.join(
      ","
    )}&sparkline=true&price_change_percentage=24h`;

    const res = await fetch(url, {
      signal: AbortSignal.timeout(5000),
      next: { revalidate: 60 },
    });

    if (!res.ok) return null;

    const json = (await res.json()) as CoinGeckoMarketsResponseItem[];
    if (!Array.isArray(json)) return null;

    const map: Record<string, CoinGeckoMarket> = {};
    for (const item of json) {
      if (typeof item.current_price !== "number") continue;
      map[item.id] = {
        id: item.id,
        symbol: item.symbol,
        currentPrice: item.current_price,
        changePercent24h: item.price_change_percentage_24h ?? 0,
        high24h: item.high_24h ?? item.current_price,
        low24h: item.low_24h ?? item.current_price,
        totalVolume: item.total_volume ?? 0,
        sparkline7d: item.sparkline_in_7d?.price ?? [],
      };
    }
    return map;
  } catch {
    return null;
  }
}
