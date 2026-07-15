"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/Input";
import { ToolField } from "@/components/tools/ToolField";
import { ToolResultCard } from "@/components/tools/ToolResultCard";
import { ToolLineChart } from "@/components/tools/ToolLineChart";
import { formatCurrency } from "@/lib/utils";

/**
 * Calculadora de Juros Compostos: mostra como um valor investido cresce
 * ao longo do tempo com juros sobre juros, com gráfico da evolução.
 */
export function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState(1000);
  const [monthlyRate, setMonthlyRate] = useState(1);
  const [months, setMonths] = useState(60);

  const { finalValue, series, labels } = useMemo(() => {
    const rate = monthlyRate / 100;
    const values: number[] = [];
    const lbls: string[] = [];
    let current = principal;
    const step = Math.max(1, Math.round(months / 12));
    for (let m = 0; m <= months; m += step) {
      current = principal * Math.pow(1 + rate, m);
      values.push(Math.round(current));
      lbls.push(`${m}m`);
    }
    return { finalValue: principal * Math.pow(1 + rate, months), series: values, labels: lbls };
  }, [principal, monthlyRate, months]);

  const totalInvested = principal;
  const totalInterest = finalValue - totalInvested;

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="flex flex-col gap-5">
        <ToolField label="Valor inicial investido" suffix="R$">
          <Input
            type="number"
            value={principal}
            onChange={(e) => setPrincipal(Number(e.target.value) || 0)}
            min={0}
          />
        </ToolField>
        <ToolField label="Taxa de juros mensal" suffix="%">
          <Input
            type="number"
            step="0.1"
            value={monthlyRate}
            onChange={(e) => setMonthlyRate(Number(e.target.value) || 0)}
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
        <ToolResultCard label="Valor final estimado" value={formatCurrency(finalValue)} tone="gold" />
        <div className="grid grid-cols-2 gap-4">
          <ToolResultCard label="Total investido" value={formatCurrency(totalInvested)} />
          <ToolResultCard label="Total em juros" value={formatCurrency(totalInterest)} />
        </div>
      </div>

      <div className="md:col-span-2">
        <div className="h-72 rounded-2xl border border-border-subtle bg-surface p-6">
          <ToolLineChart
            labels={labels}
            series={[{ label: "Patrimônio", values: series, color: "#d4af37" }]}
            valueFormatter={(v) => formatCurrency(v)}
          />
        </div>
      </div>
    </div>
  );
}
