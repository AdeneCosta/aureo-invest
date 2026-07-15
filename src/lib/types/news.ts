import type { ArticleBlock, IllustrationVariant } from "@/lib/types/article";

export type NewsCategorySlug =
  | "brasil"
  | "estados-unidos"
  | "economia-mundial"
  | "bolsa"
  | "empresas"
  | "criptomoedas"
  | "juros"
  | "inflacao"
  | "banco-central"
  | "tecnologia";

export interface NewsCategoryMeta {
  slug: NewsCategorySlug;
  label: string;
}

export interface NewsImpact {
  direction: "positive" | "negative" | "neutral";
  text: string;
}

export interface RelatedAssetLink {
  symbol: string;
  name: string;
  href: string;
}

/**
 * Estrutura de uma notícia. O corpo (`body`) reaproveita o mesmo tipo
 * `ArticleBlock[]` do Centro de Aprendizado — notícias precisam de
 * parágrafos, listas, citações e callouts, exatamente o que já é
 * modelado ali, evitando duplicar a lógica de renderização de blocos.
 */
export interface NewsArticle {
  slug: string;
  title: string;
  dek: string;
  category: NewsCategorySlug;
  tags: string[];
  coverVariant: IllustrationVariant;
  publishedLabel: string;
  readingTimeMinutes: number;
  body: ArticleBlock[];
  marketImpacts: NewsImpact[];
  relatedAssets?: RelatedAssetLink[];
  relatedArticleSlugs?: string[];
  discoveryExcludeId?: string;
  featured?: boolean;
}
