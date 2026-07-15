/**
 * Camada de integração com a API SGS (Sistema Gerenciador de Séries
 * Temporais) do Banco Central do Brasil — pública, gratuita e sem
 * necessidade de chave/cadastro.
 *
 * Séries utilizadas (valores anualizados/percentuais, compatíveis com o
 * formato já usado no mock de lib/data/markets.ts):
 * - 432   = Meta da taxa Selic definida pelo Copom (% a.a.)
 * - 4392  = Taxa CDI acumulada no mês, anualizada (% a.a.)
 * - 13522 = IPCA acumulado em 12 meses (%)
 *
 * Nunca lança exceção: em qualquer falha (rede, timeout, resposta
 * inesperada), retorna `null` para que a camada de dados decida o
 * fallback (valores mock).
 */

export interface SgsReading {
  date: string;
  value: number;
}

interface SgsResponseItem {
  data: string;
  valor: string;
}

const SGS_BASE = "https://api.bcb.gov.br/dados/serie/bcdata.sgs";

export const BCB_SERIES = {
  selicMeta: 432,
  cdiAnualizado: 4392,
  ipca12Meses: 13522,
} as const;

/**
 * Busca as últimas `count` leituras de uma série do SGS. Retorna `null`
 * em caso de falha. O array retornado vem em ordem cronológica (mais
 * antiga primeiro), como a própria API do BCB devolve.
 */
export async function fetchSgsSeries(
  codigo: number,
  count = 2
): Promise<SgsReading[] | null> {
  try {
    const url = `${SGS_BASE}.${codigo}/dados/ultimos/${count}?formato=json`;
    const res = await fetch(url, {
      signal: AbortSignal.timeout(5000),
      next: { revalidate: 3600 },
    });

    if (!res.ok) return null;

    const json = (await res.json()) as SgsResponseItem[];
    if (!Array.isArray(json) || json.length === 0) return null;

    return json.map((item) => ({
      date: item.data,
      value: Number(item.valor.replace(",", ".")),
    }));
  } catch {
    return null;
  }
}

/**
 * Busca a leitura mais recente de uma série, junto com a leitura anterior
 * para permitir cálculo de variação. Retorna `null` se não houver dados.
 */
export async function fetchSgsLatest(
  codigo: number
): Promise<{ latest: SgsReading; previous: SgsReading | null } | null> {
  const series = await fetchSgsSeries(codigo, 2);
  if (!series || series.length === 0) return null;

  const latest = series[series.length - 1];
  const previous = series.length > 1 ? series[series.length - 2] : null;
  return { latest, previous };
}
