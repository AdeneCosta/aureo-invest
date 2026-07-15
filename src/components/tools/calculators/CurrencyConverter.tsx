"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/Input";
import { ToolField } from "@/components/tools/ToolField";
import { ToolResultCard } from "@/components/tools/ToolResultCard";
import { mockCurrencyRates } from "@/lib/data/tools";
import { formatCurrency } from "@/lib/utils";

/**
 * Conversor de Moedas: taxas mock (BRL como referência), mas cálculo
 * real de conversão em tempo real conforme o usuário digita.
 */
export function CurrencyConverter() {
  const [amount, setAmount] = useState(1000);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("BRL");

  const currencies = Object.keys(mockCurrencyRates);

  const converted = useMemo(() => {
    const fromRate = mockCurrencyRates[from]?.rateToBRL ?? 1;
    const toRate = mockCurrencyRates[to]?.rateToBRL ?? 1;
    const amountInBRL = amount * fromRate;
    return amountInBRL / toRate;
  }, [amount, from, to]);

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="flex flex-col gap-5">
        <ToolField label="Valor">
          <Input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value) || 0)}
            min={0}
          />
        </ToolField>
        <ToolField label="De">
          <select
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="h-11 w-full rounded-full border border-border-subtle-strong bg-surface px-4 text-sm text-foreground outline-none focus:border-gold"
          >
            {currencies.map((code) => (
              <option key={code} value={code}>
                {code} — {mockCurrencyRates[code].label}
              </option>
            ))}
          </select>
        </ToolField>
        <ToolField label="Para">
          <select
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="h-11 w-full rounded-full border border-border-subtle-strong bg-surface px-4 text-sm text-foreground outline-none focus:border-gold"
          >
            {currencies.map((code) => (
              <option key={code} value={code}>
                {code} — {mockCurrencyRates[code].label}
              </option>
            ))}
          </select>
        </ToolField>
      </div>

      <div className="flex flex-col gap-4">
        <ToolResultCard
          label={`Valor convertido em ${to}`}
          value={formatCurrency(converted, to === "BRL" ? "BRL" : to)}
          tone="gold"
        />
        <p className="text-xs text-muted-2">
          Taxas de referência simuladas — estrutura já plugável para uma API de cotações real.
        </p>
      </div>
    </div>
  );
}
