export type ToolSlug =
  | "juros-compostos"
  | "aportes"
  | "patrimonio"
  | "renda-passiva"
  | "rentabilidade"
  | "dividendos"
  | "conversor-moedas"
  | "conversor-criptomoedas";

export type ToolCategory = "crescimento" | "renda" | "conversores";

export interface ToolMeta {
  slug: ToolSlug;
  title: string;
  description: string;
  category: ToolCategory;
  icon: string;
}

export interface ToolCategoryMeta {
  slug: ToolCategory;
  label: string;
}
