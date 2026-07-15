"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/Input";
import { ToolField } from "@/components/tools/ToolField";
import { ToolResultCard } from "@/components/tools/ToolResultCard";
import { formatCurrency } from "@/lib/utils";

/**
 * Simulador de Renda Passiva: a partir da renda mensal desejada e da
 * taxa de rendimento anual esperada, calcula o capital necessário.
 */
export function PassiveIncomeSimulator() {
  const [desiredMonthlyIncome, setDesiredMonthlyIncome] = useState(3000);
  const [annualYield, setAnnualYield] = useState(8);

  const requiredCapital = useMemo(() => {
    const monthlyYield = annualYield / 100 / 12;
    return monthlyYield > 0 ? desiredMonthlyIncome / monthlyYield : 0;
  }, [desiredMonthlyIncome, annualYield]);

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="flex flex-col gap-5">
        <ToolField label="Renda mensal desejada" suffix="R$">
          <Input
            type="number"
            value={desiredMonthlyIncome}
            onChange={(e) => setDesiredMonthlyIncome(Number(e.target.value) || 0)}
            min={0}
          />
        </ToolField>
        <ToolField label="Rendimento anual esperado" suffix="%">
          <Input
            type="number"
            step="0.1"
            value={annualYield}
            onChange={(e) => setAnnualYield(Number(e.target.value) || 0)}
            min={0.1}
          />
        </ToolField>
      </div>

      <div className="flex flex-col gap-4">
        <ToolResultCard label="Capital necessário" value={formatCurrency(requiredCapital)} tone="gold" />
        <ToolResultCard
          label="Renda mensal com esse capital"
          value={formatCurrency(desiredMonthlyIncome)}
        />
      </div>
    </div>
  );
}
