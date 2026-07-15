export type AssetCategory =
  | "indice"
  | "cripto"
  | "commodity"
  | "moeda"
  | "juros";

export interface MarketAsset {
  id: string;
  symbol: string;
  name: string;
  category: AssetCategory;
  currency: string;
  price: number;
  changePercent: number;
  changeAbsolute: number;
  high: number;
  low: number;
  volume: string;
  sparkline: number[];
  href: string;
}
