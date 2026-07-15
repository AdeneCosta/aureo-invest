"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/Input";
import { ToolField } from "@/components/tools/ToolField";
import { ToolResultCard } from "@/components/tools/ToolResultCard";
import { ToolLineChart } from "@/components/tools/ToolLineChart";
import { formatCurrency } from "@/lib/utils";

/**
 * Calculadora de Aportes: simula o crescimento de aportes mensais
 * recorrentes (sem capital inicial relevante) ao longo dos anos.
 */
export function ContributionsCalculator() {
  const [monthlyContribution, setMonthlyContribution] = useState(500);
  const [monthlyRate, setMonthlyRate] = useState(0.8);
  const [months, setMonths] = useState(120);

  const { finalValue, series, labels, totalContributed } = useMemo(() => {
    const rate = monthlyRate / 100;
    const values: number[] = [];
    const lbls: string[] = [];
    let current = 0;
    const step = Math.max(1, Math.round(months / 12));
    for (let m = 0; m <= months; m++) {
      current = current * (1 + rate) + monthlyContribution;
      if (m % step === 0) {
        values.push(Math.round(current));
        lbls.push(`${m}m`);
      }
    }
    return {
      finalValue: current,
      series: values,
      labels: lbls,
      totalContributed: monthlyContribution * months,
    };
  }, [monthlyContribution, monthlyRate, months]);

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="flex flex-col gap-5">
        <ToolField label="Aporte mensal" suffix="R$">
          <Input
            type="number"
            value={monthlyContribution}
            onChange={(e) => setMonthlyContribution(Number(e.target.value) || 0)}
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
        <ToolResultCard label="Patrimônio final estimado" value={formatCurrency(finalValue)} tone="gold" />
        <div className="grid grid-cols-2 gap-4">
          <ToolResultCard label="Total aportado" value={formatCurrency(totalContributed)} />
          <ToolResultCard label="Total em juros" value={formatCurrency(finalValue - totalContributed)} />
        </div>
      </div>

      <div className="md:col-span-2">
        <div className="h-72 rounded-2xl border border-border-subtle bg-surface p-6">
          <ToolLineChart
            labels={labels}
            series={[{ label: "Patrimônio acumulado", values: series, color: "#d4af37" }]}
            valueFormatter={(v) => formatCurrency(v)}
          />
        </div>
      </div>
    </div>
  );
}
