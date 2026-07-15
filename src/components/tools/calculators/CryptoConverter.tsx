"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/Input";
import { ToolField } from "@/components/tools/ToolField";
import { ToolResultCard } from "@/components/tools/ToolResultCard";
import { mockCryptoRates } from "@/lib/data/tools";
import { formatCurrency, formatNumber } from "@/lib/utils";

/**
 * Conversor de Criptomoedas: taxas mock (BRL como referência), mas
 * cálculo real de conversão em tempo real conforme o usuário digita.
 */
export function CryptoConverter() {
  const [amount, setAmount] = useState(0.1);
  const [from, setFrom] = useState("BTC");
  const [to, setTo] = useState("BRL");

  const cryptos = Object.keys(mockCryptoRates);

  const converted = useMemo(() => {
    const fromRate = mockCryptoRates[from]?.rateToBRL ?? 1;
    const toRate = mockCryptoRates[to]?.rateToBRL ?? 1;
    const amountInBRL = amount * fromRate;
    return amountInBRL / toRate;
  }, [amount, from, to]);

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="flex flex-col gap-5">
        <ToolField label="Quantidade">
          <Input
            type="number"
            step="0.0001"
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
            {cryptos.map((code) => (
              <option key={code} value={code}>
                {code} — {mockCryptoRates[code].label}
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
            {cryptos.map((code) => (
              <option key={code} value={code}>
                {code} — {mockCryptoRates[code].label}
              </option>
            ))}
          </select>
        </ToolField>
      </div>

      <div className="flex flex-col gap-4">
        <ToolResultCard
          label={`Valor convertido em ${to}`}
          value={to === "BRL" ? formatCurrency(converted) : `${formatNumber(converted, { maximumFractionDigits: 6 })} ${to}`}
          tone="gold"
        />
        <p className="text-xs text-muted-2">
          Taxas de referência simuladas — estrutura já plugável para uma API de cotações real.
        </p>
      </div>
    </div>
  );
}
