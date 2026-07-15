export type AssetDetailCategory = "acao" | "cripto" | "renda-fixa";
export type ChartPeriod = "1D" | "1M" | "1A" | "MAX";

export interface PriceSeries {
  labels: string[];
  values: number[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface RelatedNewsItem {
  title: string;
  summary: string;
  date: string;
  href: string;
}

export interface KeyEvent {
  date: string;
  title: string;
  description: string;
}

/**
 * Estrutura completa de conteúdo de uma página de ativo individual.
 * Serve de contrato de dados para o template AssetDetailPage — pensado para
 * ser preenchido, nas próximas fases, para todos os demais ativos da
 * plataforma (basta adicionar uma nova entrada em asset-details.ts, sem
 * alterar nenhum componente).
 */
export interface AssetDetail {
  id: string;
  symbol: string;
  name: string;
  category: AssetDetailCategory;
  tagline: string;
  currency: string;
  price: number;
  changePercent: number;
  changeAbsolute: number;
  high52w: number;
  low52w: number;
  volume: string;
  priceHistory: Record<ChartPeriod, PriceSeries>;
  summary: string;
  whatIsIt: string;
  howItWorks: string;
  history: string;
  howToInvest: string;
  advantages: string[];
  risks: string[];
  relatedNews: RelatedNewsItem[];
  faq: FaqItem[];
  keyEvents: KeyEvent[];
  funFacts: string[];
  discoveryExcludeId?: string;
}
