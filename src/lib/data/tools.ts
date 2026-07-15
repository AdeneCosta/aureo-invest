import type { ToolMeta, ToolCategoryMeta } from "@/lib/types/tool";

export const toolCategories: ToolCategoryMeta[] = [
  { slug: "crescimento", label: "Crescimento de patrimônio" },
  { slug: "renda", label: "Renda e dividendos" },
  { slug: "conversores", label: "Conversores" },
];

export const toolsList: ToolMeta[] = [
  {
    slug: "juros-compostos",
    title: "Calculadora de Juros Compostos",
    description: "Veja como um valor investido cresce ao longo do tempo com juros sobre juros.",
    category: "crescimento",
    icon: "TrendingUp",
  },
  {
    slug: "aportes",
    title: "Calculadora de Aportes",
    description: "Simule o crescimento de aportes mensais recorrentes ao longo dos anos.",
    category: "crescimento",
    icon: "PiggyBank",
  },
  {
    slug: "patrimonio",
    title: "Simulador de Patrimônio",
    description: "Projete a evolução do seu patrimônio combinando capital inicial e aportes mensais.",
    category: "crescimento",
    icon: "LineChart",
  },
  {
    slug: "rentabilidade",
    title: "Calculadora de Rentabilidade",
    description: "Calcule o retorno total e a rentabilidade anualizada (CAGR) de um investimento.",
    category: "crescimento",
    icon: "Percent",
  },
  {
    slug: "renda-passiva",
    title: "Simulador de Renda Passiva",
    description: "Descubra quanto patrimônio você precisa para gerar a renda passiva mensal desejada.",
    category: "renda",
    icon: "Wallet",
  },
  {
    slug: "dividendos",
    title: "Calculadora de Dividendos",
    description: "Estime a renda mensal e anual gerada por uma carteira de ações pagadoras de dividendos.",
    category: "renda",
    icon: "Coins",
  },
  {
    slug: "conversor-moedas",
    title: "Conversor de Moedas",
    description: "Converta entre real, dólar, euro e libra com taxas de referência.",
    category: "conversores",
    icon: "ArrowLeftRight",
  },
  {
    slug: "conversor-criptomoedas",
    title: "Conversor de Criptomoedas",
    description: "Converta entre Bitcoin, Ethereum, Solana e real com taxas de referência.",
    category: "conversores",
    icon: "Bitcoin",
  },
];

export function getToolBySlug(slug: string) {
  return toolsList.find((tool) => tool.slug === slug);
}

export function getToolsByCategory(category: string) {
  return toolsList.filter((tool) => tool.category === category);
}

/**
 * Taxas de câmbio mock (BRL como referência) — estrutura plugável para
 * uma API de cotações real em fases futuras, sem exigir mudanças nos
 * componentes conversores.
 */
export const mockCurrencyRates: Record<string, { label: string; rateToBRL: number }> = {
  USD: { label: "Dólar americano", rateToBRL: 5.42 },
  EUR: { label: "Euro", rateToBRL: 5.85 },
  GBP: { label: "Libra esterlina", rateToBRL: 6.83 },
  BRL: { label: "Real", rateToBRL: 1 },
};

export const mockCryptoRates: Record<string, { label: string; rateToBRL: number }> = {
  BTC: { label: "Bitcoin", rateToBRL: 385000 },
  ETH: { label: "Ethereum", rateToBRL: 14200 },
  SOL: { label: "Solana", rateToBRL: 620 },
  USDT: { label: "Tether", rateToBRL: 5.4 },
  BRL: { label: "Real", rateToBRL: 1 },
};
