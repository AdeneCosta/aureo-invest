export interface SearchTerm {
  term: string;
  category: string;
  href: string;
}

export const searchTerms: SearchTerm[] = [
  { term: "Bitcoin", category: "Criptomoeda", href: "/criptomoedas/bitcoin" },
  { term: "PETR4", category: "Ação", href: "/investimentos/acoes/petr4" },
  { term: "Tesouro Selic", category: "Renda Fixa", href: "/investimentos/renda-fixa/tesouro-selic" },
  { term: "ETF", category: "Categoria", href: "/investimentos/etfs" },
  { term: "FIIs", category: "Categoria", href: "/investimentos/fiis" },
  { term: "CDB", category: "Renda Fixa", href: "/investimentos/renda-fixa/cdb" },
  { term: "LCI", category: "Renda Fixa", href: "/investimentos/renda-fixa/lci" },
  { term: "LCA", category: "Renda Fixa", href: "/investimentos/renda-fixa/lca" },
  { term: "IPCA", category: "Indicador", href: "/mercados/ipca" },
  { term: "CDI", category: "Indicador", href: "/mercados/cdi" },
  { term: "Nasdaq", category: "Índice", href: "/mercados/nasdaq" },
  { term: "Ibovespa", category: "Índice", href: "/mercados/ibovespa" },
  { term: "S&P500", category: "Índice", href: "/mercados/sp500" },
  { term: "Dividendos", category: "Aprenda", href: "/aprenda/dividendos" },
  { term: "Juros Compostos", category: "Aprenda", href: "/aprenda/juros-compostos" },
  { term: "Reserva de Emergência", category: "Aprenda", href: "/aprenda/reserva-de-emergencia" },
  { term: "Como investir", category: "Aprenda", href: "/aprenda/como-investir" },
];
