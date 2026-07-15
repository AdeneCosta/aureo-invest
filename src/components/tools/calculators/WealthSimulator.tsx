"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/Input";
import { ToolField } from "@/components/tools/ToolField";
import { ToolResultCard } from "@/components/tools/ToolResultCard";
import { ToolLineChart } from "@/components/tools/ToolLineChart";
import { formatCurrency } from "@/lib/utils";

/**
 * Simulador de Patrimônio: combina capital inicial + aportes mensais +
 * taxa de juros para projetar a evolução total do patrimônio.
 */
export function WealthSimulator() {
  const [initialCapital, setInitialCapital] = useState(10000);
  const [monthlyContribution, setMonthlyContribution] = useState(500);
  const [monthlyRate, setMonthlyRate] = useState(0.8);
  const [years, setYears] = useState(15);

  const { finalValue, series, labels, totalContributed } = useMemo(() => {
    const rate = monthlyRate / 100;
    const months = years * 12;
    const values: number[] = [];
    const lbls: string[] = [];
    let current = initialCapital;
    for (let m = 0; m <= months; m++) {
      if (m > 0) current = current * (1 + rate) + monthlyContribution;
      if (m % 12 === 0) {
        values.push(Math.round(current));
        lbls.push(`Ano ${m / 12}`);
      }
    }
    return {
      finalValue: current,
      series: values,
      labels: lbls,
      totalContributed: initialCapital + monthlyContribution * months,
    };
  }, [initialCapital, monthlyContribution, monthlyRate, years]);

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="flex flex-col gap-5">
        <ToolField label="Capital inicial" suffix="R$">
          <Input
            type="number"
            value={initialCapital}
            onChange={(e) => setInitialCapital(Number(e.target.value) || 0)}
            min={0}
          />
        </ToolField>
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
        <ToolField label="Período" suffix="anos">
          <Input
            type="number"
            value={years}
            onChange={(e) => setYears(Number(e.target.value) || 0)}
            min={1}
          />
        </ToolField>
      </div>

      <div className="flex flex-col gap-4">
        <ToolResultCard label="Patrimônio projetado" value={formatCurrency(finalValue)} tone="gold" />
        <div className="grid grid-cols-2 gap-4">
          <ToolResultCard label="Total investido" value={formatCurrency(totalContributed)} />
          <ToolResultCard label="Total em juros" value={formatCurrency(finalValue - totalContributed)} />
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
