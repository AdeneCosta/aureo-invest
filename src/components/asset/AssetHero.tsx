"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { formatNumber, formatPercent } from "@/lib/utils";
import type { AssetDetail } from "@/lib/types/asset-detail";

const categoryLabel: Record<AssetDetail["category"], string> = {
  acao: "Ação",
  cripto: "Criptomoeda",
  "renda-fixa": "Renda Fixa",
};

interface AssetHeroProps {
  asset: AssetDetail;
}

/**
 * Cabeçalho editorial da página de ativo: nome, símbolo, tagline curiosa,
 * preço em destaque, variação e faixa de 52 semanas — pensado como um
 * "abre-alas" de storytelling, não uma tabela de dados fria.
 */
export function AssetHero({ asset }: AssetHeroProps) {
  const positive = asset.changePercent >= 0;
  const priceDecimals = asset.price < 10 ? 4 : 2;

  return (
    <section className="section-y relative overflow-hidden bg-background pt-32 md:pt-40">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center gap-3"
        >
          <span className="rounded-full border border-border-subtle-strong bg-surface px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold">
            {categoryLabel[asset.category]}
          </span>
          <span className="text-sm uppercase tracking-wide text-muted-2">{asset.symbol}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="mt-6 max-w-3xl font-display text-h1 font-semibold leading-tight text-foreground"
        >
          {asset.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-4 max-w-2xl text-lg leading-relaxed text-muted"
        >
          {asset.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-10 flex flex-wrap items-end gap-8"
        >
          <div>
            <p className="font-display text-4xl font-semibold tabular-nums text-foreground md:text-5xl">
              {asset.currency === "BRL" ? "R$ " : "US$ "}
              {formatNumber(asset.price, { maximumFractionDigits: priceDecimals })}
            </p>
            <div className="mt-3 flex items-center gap-3">
              <Badge tone={asset.changePercent === 0 ? "neutral" : positive ? "positive" : "negative"}>
                {formatPercent(asset.changePercent)}
              </Badge>
              <span className="text-sm text-muted-2">
                {positive ? "+" : ""}
                {formatNumber(asset.changeAbsolute, { maximumFractionDigits: priceDecimals })} hoje
              </span>
            </div>
          </div>

          <div className="flex gap-8 border-l border-border-subtle pl-8 text-sm">
            <div>
              <p className="text-muted-2">Máxima 52 sem.</p>
              <p className="mt-1 font-medium tabular-nums text-foreground">
                {formatNumber(asset.high52w, { maximumFractionDigits: priceDecimals })}
              </p>
            </div>
            <div>
              <p className="text-muted-2">Mínima 52 sem.</p>
              <p className="mt-1 font-medium tabular-nums text-foreground">
                {formatNumber(asset.low52w, { maximumFractionDigits: priceDecimals })}
              </p>
            </div>
            <div>
              <p className="text-muted-2">Volume</p>
              <p className="mt-1 font-medium tabular-nums text-foreground">{asset.volume}</p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
