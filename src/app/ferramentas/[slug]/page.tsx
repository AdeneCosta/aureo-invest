import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ToolShell } from "@/components/tools/ToolShell";
import { getToolBySlug, toolsList } from "@/lib/data/tools";
import { CompoundInterestCalculator } from "@/components/tools/calculators/CompoundInterestCalculator";
import { ContributionsCalculator } from "@/components/tools/calculators/ContributionsCalculator";
import { WealthSimulator } from "@/components/tools/calculators/WealthSimulator";
import { ReturnCalculator } from "@/components/tools/calculators/ReturnCalculator";
import { PassiveIncomeSimulator } from "@/components/tools/calculators/PassiveIncomeSimulator";
import { DividendCalculator } from "@/components/tools/calculators/DividendCalculator";
import { CurrencyConverter } from "@/components/tools/calculators/CurrencyConverter";
import { CryptoConverter } from "@/components/tools/calculators/CryptoConverter";
import type { ToolSlug } from "@/lib/types/tool";

type Props = {
  params: Promise<{ slug: string }>;
};

const calculatorMap: Record<ToolSlug, () => React.ReactElement> = {
  "juros-compostos": CompoundInterestCalculator,
  aportes: ContributionsCalculator,
  patrimonio: WealthSimulator,
  rentabilidade: ReturnCalculator,
  "renda-passiva": PassiveIncomeSimulator,
  dividendos: DividendCalculator,
  "conversor-moedas": CurrencyConverter,
  "conversor-criptomoedas": CryptoConverter,
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  return tool
    ? { title: tool.title, description: tool.description }
    : { title: slug.replace(/-/g, " ") };
}

export function generateStaticParams() {
  return toolsList.map((tool) => ({ slug: tool.slug }));
}

export default async function FerramentaPage({ params }: Props) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  const Calculator = calculatorMap[tool.slug];

  return (
    <ToolShell tool={tool}>
      <Calculator />
    </ToolShell>
  );
}
