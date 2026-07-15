export type ArticleCategorySlug =
  | "introducao-aos-investimentos"
  | "como-comecar"
  | "renda-fixa"
  | "renda-variavel"
  | "bolsa-de-valores"
  | "fiis"
  | "etfs"
  | "fundos"
  | "criptomoedas"
  | "analise-tecnica"
  | "analise-fundamentalista"
  | "gestao-de-risco"
  | "dividendos"
  | "economia"
  | "planejamento-financeiro"
  | "imposto-de-renda"
  | "glossario-financeiro";

export type IllustrationVariant = "waves" | "orbit" | "peaks" | "grid" | "coins" | "shield";

export type ArticleBlock =
  | { type: "heading"; id: string; text: string }
  | { type: "paragraph"; text: string }
  | { type: "quote"; text: string; author?: string }
  | { type: "list"; ordered?: boolean; items: string[] }
  | { type: "callout"; tone: "info" | "warning" | "success"; text: string }
  | { type: "image"; variant: IllustrationVariant; caption?: string }
  | { type: "infographic"; data: InfographicData }
  | { type: "video"; title: string; description?: string };

export interface InfographicSeries {
  label: string;
  values: number[];
  tone?: "gold" | "blue" | "success" | "danger";
}

export interface InfographicData {
  kind: "bar-compare" | "line-growth" | "donut-split";
  title: string;
  description?: string;
  labels: string[];
  series: InfographicSeries[];
  unit?: string;
}

/**
 * Estrutura completa de um artigo do Centro de Aprendizado. O corpo
 * (`body`) é uma lista de blocos tipados — em vez de campos fixos como no
 * `AssetDetail` — porque artigos educativos têm estruturas editoriais
 * muito variadas (texto, infográfico, vídeo, citação) que precisam poder
 * ser intercaladas em qualquer ordem, escalando para dezenas de artigos
 * futuros sem exigir mudanças no tipo.
 */
export interface Article {
  slug: string;
  title: string;
  dek: string;
  category: ArticleCategorySlug;
  tags: string[];
  coverVariant: IllustrationVariant;
  featured?: boolean;
  readingTimeMinutes: number;
  body: ArticleBlock[];
  relatedSlugs?: string[];
  discoveryExcludeId?: string;
}

export interface ArticleCategoryMeta {
  slug: ArticleCategorySlug;
  label: string;
  description: string;
  icon: string;
}
