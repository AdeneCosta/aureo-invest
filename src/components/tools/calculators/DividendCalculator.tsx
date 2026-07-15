"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/Input";
import { ToolField } from "@/components/tools/ToolField";
import { ToolResultCard } from "@/components/tools/ToolResultCard";
import { formatCurrency } from "@/lib/utils";

/**
 * Calculadora de Dividendos: estima a renda mensal e anual gerada por
 * uma carteira, a partir do valor investido e do dividend yield anual.
 */
export function DividendCalculator() {
  const [portfolioValue, setPortfolioValue] = useState(50000);
  const [annualDividendYield, setAnnualDividendYield] = useState(7);

  const { annualIncome, monthlyIncome } = useMemo(() => {
    const annual = portfolioValue * (annualDividendYield / 100);
    return { annualIncome: annual, monthlyIncome: annual / 12 };
  }, [portfolioValue, annualDividendYield]);

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="flex flex-col gap-5">
        <ToolField label="Valor investido na carteira" suffix="R$">
          <Input
            type="number"
            value={portfolioValue}
            onChange={(e) => setPortfolioValue(Number(e.target.value) || 0)}
            min={0}
          />
        </ToolField>
        <ToolField label="Dividend yield anual" suffix="%">
          <Input
            type="number"
            step="0.1"
            value={annualDividendYield}
            onChange={(e) => setAnnualDividendYield(Number(e.target.value) || 0)}
            min={0}
          />
        </ToolField>
      </div>

      <div className="flex flex-col gap-4">
        <ToolResultCard label="Renda mensal estimada" value={formatCurrency(monthlyIncome)} tone="gold" />
        <ToolResultCard label="Renda anual estimada" value={formatCurrency(annualIncome)} />
      </div>
    </div>
  );
}
