import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { NewsImpact } from "@/lib/types/news";

interface MarketImpactPanelProps {
  impacts: NewsImpact[];
}

const directionMeta: Record<
  NewsImpact["direction"],
  { icon: typeof TrendingUp; tone: "positive" | "negative" | "neutral"; label: string }
> = {
  positive: { icon: TrendingUp, tone: "positive", label: "Impacto positivo" },
  negative: { icon: TrendingDown, tone: "negative", label: "Impacto negativo" },
  neutral: { icon: Minus, tone: "neutral", label: "Impacto neutro" },
};

/**
 * Painel de possíveis impactos nos mercados, com badges coloridas por
 * direção (positivo/negativo/neutro) — traduz a notícia em contexto
 * prático para o investidor, em vez de deixá-lo apenas com a manchete.
 */
export function MarketImpactPanel({ impacts }: MarketImpactPanelProps) {
  if (impacts.length === 0) return null;

  return (
    <div className="rounded-2xl border border-border-subtle bg-surface p-6">
      <h3 className="font-display text-base font-semibold text-foreground">
        Possíveis impactos nos mercados
      </h3>
      <div className="mt-5 flex flex-col gap-4">
        {impacts.map((impact, i) => {
          const meta = directionMeta[impact.direction];
          const Icon = meta.icon;
          return (
            <div key={i} className="flex gap-3">
              <Badge tone={meta.tone} className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full p-0">
                <Icon size={13} />
              </Badge>
              <p className="text-sm leading-relaxed text-muted">{impact.text}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
