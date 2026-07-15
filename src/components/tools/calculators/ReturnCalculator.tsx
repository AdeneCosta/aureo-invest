"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/Input";
import { ToolField } from "@/components/tools/ToolField";
import { ToolResultCard } from "@/components/tools/ToolResultCard";
import { formatCurrency, formatPercent } from "@/lib/utils";

/**
 * Calculadora de Rentabilidade: retorno total e rentabilidade anualizada
 * (CAGR) entre um valor inicial e um valor final, num período em meses.
 */
export function ReturnCalculator() {
  const [initialValue, setInitialValue] = useState(10000);
  const [finalValue, setFinalValue] = useState(13500);
  const [months, setMonths] = useState(24);

  const { totalReturn, cagr, absoluteGain } = useMemo(() => {
    const gain = finalValue - initialValue;
    const total = initialValue > 0 ? (gain / initialValue) * 100 : 0;
    const years = months / 12;
    const cagrValue =
      initialValue > 0 && years > 0
        ? (Math.pow(finalValue / initialValue, 1 / years) - 1) * 100
        : 0;
    return { totalReturn: total, cagr: cagrValue, absoluteGain: gain };
  }, [initialValue, finalValue, months]);

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="flex flex-col gap-5">
        <ToolField label="Valor inicial" suffix="R$">
          <Input
            type="number"
            value={initialValue}
            onChange={(e) => setInitialValue(Number(e.target.value) || 0)}
            min={0}
          />
        </ToolField>
        <ToolField label="Valor final" suffix="R$">
          <Input
            type="number"
            value={finalValue}
            onChange={(e) => setFinalValue(Number(e.target.value) || 0)}
            min={0}
          />
        </ToolField>
        <ToolField label="Período" suffix="meses">
          <Input
            type="number"
            value={months}
            onChange={(e) => setMonths(Number(e.target.value) || 0)}
            min={1}
          />
        </ToolField>
      </div>

      <div className="flex flex-col gap-4">
        <ToolResultCard label="Retorno total" value={formatPercent(totalReturn)} tone="gold" />
        <div className="grid grid-cols-2 gap-4">
          <ToolResultCard label="Ganho absoluto" value={formatCurrency(absoluteGain)} />
          <ToolResultCard label="Rentabilidade anualizada (CAGR)" value={formatPercent(cagr)} />
        </div>
      </div>
    </div>
  );
}
