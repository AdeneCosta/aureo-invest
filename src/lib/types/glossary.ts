export type GlossaryCategory =
  | "indicadores"
  | "renda-fixa"
  | "renda-variavel"
  | "macroeconomia"
  | "mercado";

export interface GlossaryTerm {
  slug: string;
  term: string;
  shortDefinition: string;
  explanation: string;
  example: string;
  category: GlossaryCategory;
  relatedTermSlugs?: string[];
}
