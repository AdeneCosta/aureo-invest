import type { NewsCategoryMeta } from "@/lib/types/news";

/**
 * As 10 categorias exigidas pelo cliente para a seção de Notícias.
 * Alimentam os filtros/pills do índice `/noticias`.
 */
export const newsCategories: NewsCategoryMeta[] = [
  { slug: "brasil", label: "Brasil" },
  { slug: "estados-unidos", label: "Estados Unidos" },
  { slug: "economia-mundial", label: "Economia Mundial" },
  { slug: "bolsa", label: "Bolsa" },
  { slug: "empresas", label: "Empresas" },
  { slug: "criptomoedas", label: "Criptomoedas" },
  { slug: "juros", label: "Juros" },
  { slug: "inflacao", label: "Inflação" },
  { slug: "banco-central", label: "Banco Central" },
  { slug: "tecnologia", label: "Tecnologia" },
];
