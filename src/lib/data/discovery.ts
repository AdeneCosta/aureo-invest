import type { DiscoveryItem } from "@/lib/types/discovery";

/**
 * Conteúdo mock para a seção editorial "Explore" da Home e para o
 * componente reutilizável RelatedContentGrid. Nas próximas fases, cada
 * página (ativo, artigo, notícia) poderá fornecer sua própria lista de
 * itens relacionados usando esta mesma estrutura de dados.
 */
export const homeDiscoveryItems: DiscoveryItem[] = [
  {
    id: "fiis-dividendos",
    title: "Por que os fundos imobiliários pagam todo mês?",
    description:
      "Entenda o mecanismo por trás dos rendimentos mensais dos FIIs e por que eles atraem quem busca renda passiva.",
    href: "/investimentos/fiis",
    tag: "FIIs",
    ctaLabel: "Descubra como funciona",
  },
  {
    id: "bitcoin-motor",
    title: "O que realmente move o preço do Bitcoin?",
    description:
      "Oferta limitada, ciclos de metade de recompensa, liquidez global — os bastidores da criptomoeda mais discutida do mundo.",
    href: "/criptomoedas",
    tag: "Criptomoedas",
    ctaLabel: "Explorar o tema",
  },
  {
    id: "juros-compostos",
    title: "Juros compostos: a força que Einstein chamava de 8ª maravilha",
    description:
      "Um pequeno aporte, repetido com disciplina, pode se transformar em patrimônio relevante. Veja a matemática por trás disso.",
    href: "/aprenda/juros-compostos",
    tag: "Aprenda",
    ctaLabel: "Entender o conceito",
  },
  {
    id: "renda-fixa-risco",
    title: "Renda fixa não é sem risco. Entenda por quê.",
    description:
      "Marcação a mercado, risco de crédito, liquidez: o que ninguém te conta antes de comprar seu primeiro CDB.",
    href: "/investimentos/renda-fixa",
    tag: "Renda Fixa",
    ctaLabel: "Ver os riscos reais",
  },
  {
    id: "acoes-dividendos",
    title: "Como algumas ações pagam mais que a renda fixa",
    description:
      "O que é dividend yield, payout e como identificar empresas pagadoras de dividendos consistentes.",
    href: "/investimentos/acoes",
    tag: "Ações",
    ctaLabel: "Ver estratégias",
  },
  {
    id: "etfs-diversificacao",
    title: "Um único ativo, centenas de empresas dentro",
    description:
      "Como os ETFs permitem diversificar globalmente sem precisar escolher ação por ação.",
    href: "/investimentos/etfs",
    tag: "ETFs",
    ctaLabel: "Conhecer os ETFs",
  },
];

/**
 * Retorna itens de descoberta/conteúdo relacionado para uso em qualquer
 * página da plataforma (páginas de ativo, artigos de Aprenda/Notícias,
 * páginas de categoria). Nesta fase reaproveita o mock `homeDiscoveryItems`
 * com rotação simples baseada em `excludeId`, para variar o resultado por
 * página sem repetir o próprio item. Nas próximas fases, o corpo desta
 * função poderá ser substituído por uma recomendação real (por tags,
 * categoria, popularidade etc.) sem exigir mudanças nos componentes que a
 * consomem — apenas RelatedContentGrid + DiscoveryItem[].
 */
export function getDiscoveryItems(excludeId?: string, limit = 3): DiscoveryItem[] {
  const pool = homeDiscoveryItems.filter((item) => item.id !== excludeId);
  return pool.slice(0, limit);
}
