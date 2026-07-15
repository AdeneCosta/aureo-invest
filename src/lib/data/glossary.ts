import type { GlossaryTerm } from "@/lib/types/glossary";
import type { DiscoveryItem } from "@/lib/types/discovery";
import { homeDiscoveryItems } from "@/lib/data/discovery";

export const glossaryTerms: GlossaryTerm[] = [
  {
    slug: "cdi",
    term: "CDI",
    shortDefinition: "Certificado de Depósito Interbancário — taxa usada como referência para a maioria dos investimentos de renda fixa pós-fixados.",
    explanation:
      "O CDI é a taxa média dos empréstimos que os bancos fazem entre si, no dia a dia, para fechar o caixa. Ele acompanha de perto a taxa Selic e, por isso, se tornou o principal referencial (\"benchmark\") para rentabilidade de investimentos de renda fixa pós-fixados, como CDBs, LCIs e fundos DI.",
    example: "Um CDB que rende \"110% do CDI\" paga 10% a mais do que a variação do CDI no período investido.",
    category: "renda-fixa",
    relatedTermSlugs: ["selic"],
  },
  {
    slug: "selic",
    term: "Selic",
    shortDefinition: "Taxa básica de juros da economia brasileira, definida pelo Banco Central.",
    explanation:
      "A Selic é a taxa de juros que baliza todas as outras taxas do país. Ela é definida pelo Comitê de Política Monetária (Copom) a cada cerca de 45 dias e serve como principal instrumento de controle da inflação: juros mais altos tendem a desestimular o consumo e reduzir a pressão inflacionária, e vice-versa.",
    example: "Com a Selic em 10,5% ao ano, o Tesouro Selic — título público pós-fixado — tende a render próximo desse percentual no período.",
    category: "macroeconomia",
    relatedTermSlugs: ["cdi", "ipca"],
  },
  {
    slug: "ipca",
    term: "IPCA",
    shortDefinition: "Índice de Preços ao Consumidor Amplo — o indicador oficial de inflação do Brasil.",
    explanation:
      "O IPCA mede a variação de preços de uma cesta de produtos e serviços consumidos pelas famílias brasileiras, sendo o índice usado pelo Banco Central para perseguir a meta de inflação. Investimentos indexados ao IPCA (como o Tesouro IPCA+) garantem que o poder de compra do investidor seja preservado, além de um ganho real fixo.",
    example: "Um título \"IPCA+ 6%\" rende a inflação do período mais 6% de juro real ao ano.",
    category: "macroeconomia",
    relatedTermSlugs: ["selic"],
  },
  {
    slug: "etf",
    term: "ETF",
    shortDefinition: "Fundo negociado em bolsa que replica um índice, cesta de ações ou outro ativo.",
    explanation:
      "ETF é a sigla para Exchange Traded Fund. É um fundo cujas cotas são negociadas em bolsa como se fossem uma ação, e que busca replicar a performance de um índice de referência (como o Ibovespa ou o S&P 500). Permite diversificação instantânea, já que uma única cota dá exposição a dezenas ou centenas de ativos.",
    example: "Comprar uma cota de um ETF que replica o Ibovespa é, na prática, investir de forma proporcional em todas as empresas que compõem o índice.",
    category: "renda-variavel",
  },
  {
    slug: "p-l",
    term: "P/L",
    shortDefinition: "Preço sobre Lucro — indicador que relaciona o preço da ação ao lucro gerado pela empresa.",
    explanation:
      "O P/L (Preço/Lucro) mostra quantos anos, em teoria, seriam necessários para que o lucro da empresa \"pague\" o preço atual da ação, mantendo o lucro constante. É um dos indicadores mais usados na análise fundamentalista para comparar se uma ação está \"cara\" ou \"barata\" frente a seus pares do mesmo setor.",
    example: "Uma ação com P/L de 8 é, em geral, considerada mais barata do que uma com P/L de 25, no mesmo setor.",
    category: "indicadores",
    relatedTermSlugs: ["ebitda", "roe"],
  },
  {
    slug: "dividend-yield",
    term: "Dividend Yield",
    shortDefinition: "Percentual que relaciona os dividendos pagos por uma ação ao seu preço atual.",
    explanation:
      "O Dividend Yield mostra qual percentual do preço da ação foi (ou é esperado que seja) pago em dividendos em um período, geralmente 12 meses. É um dos principais indicadores usados por investidores focados em renda passiva para comparar a atratividade de diferentes ações pagadoras de dividendos.",
    example: "Uma ação de R$ 50 que pagou R$ 4 em dividendos no ano tem dividend yield de 8%.",
    category: "indicadores",
    relatedTermSlugs: ["p-l"],
  },
  {
    slug: "roe",
    term: "ROE",
    shortDefinition: "Retorno sobre o Patrimônio Líquido — mede a eficiência de uma empresa em gerar lucro com o capital dos acionistas.",
    explanation:
      "ROE (Return on Equity) calcula o lucro líquido da empresa dividido pelo seu patrimônio líquido. É um indicador central de qualidade de gestão: empresas com ROE consistentemente alto costumam ser mais eficientes em transformar o capital investido pelos acionistas em lucro.",
    example: "Um ROE de 20% significa que, para cada R$ 100 de patrimônio líquido, a empresa gerou R$ 20 de lucro no período.",
    category: "indicadores",
    relatedTermSlugs: ["p-l", "ebitda"],
  },
  {
    slug: "ebitda",
    term: "EBITDA",
    shortDefinition: "Lucro antes de juros, impostos, depreciação e amortização — mede a geração de caixa operacional.",
    explanation:
      "EBITDA é a sigla em inglês para \"Earnings Before Interest, Taxes, Depreciation and Amortization\". É uma métrica que isola o desempenho puramente operacional de uma empresa, excluindo efeitos financeiros, tributários e contábeis não-caixa, o que facilita a comparação entre empresas com estruturas de capital diferentes.",
    example: "Duas empresas do mesmo setor com EBITDAs parecidos, mas lucros líquidos bem diferentes, podem ter estruturas de dívida ou tributação muito distintas.",
    category: "indicadores",
    relatedTermSlugs: ["roe", "market-cap"],
  },
  {
    slug: "market-cap",
    term: "Market Cap",
    shortDefinition: "Valor de mercado de uma empresa — preço da ação multiplicado pelo total de ações emitidas.",
    explanation:
      "Market Cap (capitalização de mercado) é o valor total que o mercado atribui a uma empresa listada em bolsa, calculado como preço da ação vezes número total de ações em circulação. É a métrica mais usada para classificar empresas por tamanho (small, mid e large caps).",
    example: "Uma empresa com 1 bilhão de ações a R$ 20 cada tem market cap de R$ 20 bilhões.",
    category: "indicadores",
    relatedTermSlugs: ["ebitda"],
  },
  {
    slug: "bull-market",
    term: "Bull Market",
    shortDefinition: "Período prolongado de alta nos preços dos ativos, associado a otimismo generalizado.",
    explanation:
      "Um Bull Market (mercado \"de touro\") é um ciclo em que os preços dos ativos sobem de forma consistente por um período prolongado, geralmente acompanhado de otimismo econômico, crescimento de lucros das empresas e maior apetite a risco dos investidores.",
    example: "O período entre 2009 e 2020 nos Estados Unidos é frequentemente citado como um dos maiores bull markets da história recente das ações americanas.",
    category: "mercado",
    relatedTermSlugs: ["bear-market"],
  },
  {
    slug: "bear-market",
    term: "Bear Market",
    shortDefinition: "Período prolongado de queda nos preços dos ativos, associado a pessimismo generalizado.",
    explanation:
      "Um Bear Market (mercado \"de urso\") é geralmente definido como uma queda de 20% ou mais em um índice de referência a partir de sua máxima recente, sustentada por um período prolongado. Costuma estar associado a recessões econômicas, aumento da aversão a risco e queda na confiança dos investidores.",
    example: "A crise financeira de 2008 provocou um dos bear markets mais severos das últimas décadas nas bolsas globais.",
    category: "mercado",
    relatedTermSlugs: ["bull-market"],
  },
];

export function getGlossaryTermBySlug(slug: string): GlossaryTerm | undefined {
  return glossaryTerms.find((t) => t.slug === slug.toLowerCase());
}

export function getGlossaryTermsByLetter(): Record<string, GlossaryTerm[]> {
  const grouped: Record<string, GlossaryTerm[]> = {};
  for (const term of [...glossaryTerms].sort((a, b) => a.term.localeCompare(b.term))) {
    const letter = term.term[0].toUpperCase();
    if (!grouped[letter]) grouped[letter] = [];
    grouped[letter].push(term);
  }
  return grouped;
}

export function getRelatedGlossaryTerms(term: GlossaryTerm, limit = 3): DiscoveryItem[] {
  const related = (term.relatedTermSlugs ?? [])
    .map((slug) => getGlossaryTermBySlug(slug))
    .filter((t): t is GlossaryTerm => Boolean(t))
    .map((t): DiscoveryItem => ({
      id: t.slug,
      title: t.term,
      description: t.shortDefinition,
      href: `/glossario/${t.slug}`,
      tag: "Glossário",
      ctaLabel: "Ver termo",
    }));

  if (related.length >= limit) return related.slice(0, limit);

  const sameCategory = glossaryTerms
    .filter((t) => t.category === term.category && t.slug !== term.slug)
    .filter((t) => !related.some((r) => r.id === t.slug))
    .map((t): DiscoveryItem => ({
      id: t.slug,
      title: t.term,
      description: t.shortDefinition,
      href: `/glossario/${t.slug}`,
      tag: "Glossário",
      ctaLabel: "Ver termo",
    }));

  const combined = [...related, ...sameCategory].slice(0, limit);
  if (combined.length >= limit) return combined;

  const fallback = homeDiscoveryItems
    .filter((item) => !combined.some((c) => c.id === item.id))
    .slice(0, limit - combined.length);

  return [...combined, ...fallback];
}
