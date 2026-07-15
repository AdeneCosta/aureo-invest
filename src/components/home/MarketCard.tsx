import type { MarketAsset } from "@/lib/types/market";
import { Badge } from "@/components/ui/Badge";
import { Sparkline } from "@/components/charts/Sparkline";
import { formatNumber, formatPercent } from "@/lib/utils";
import Link from "next/link";

interface MarketCardProps {
  asset: MarketAsset;
}

export function MarketCard({ asset }: MarketCardProps) {
  const positive = asset.changePercent >= 0;

  return (
    <Link
      href={asset.href}
      className="group flex w-64 shrink-0 flex-col gap-4 rounded-2xl border border-border-subtle bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 md:w-auto"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-muted-2">{asset.symbol}</p>
          <p className="mt-1 font-display text-base font-semibold text-foreground">
            {asset.name}
          </p>
        </div>
        <Badge tone={asset.changePercent === 0 ? "neutral" : positive ? "positive" : "negative"}>
          {formatPercent(asset.changePercent)}
        </Badge>
      </div>

      <div>
        <p className="font-display text-2xl font-semibold tabular-nums text-foreground">
          {formatNumber(asset.price, { maximumFractionDigits: asset.price < 10 ? 3 : 2 })}
        </p>
      </div>

      <Sparkline data={asset.sparkline} positive={positive} height={44} />

      <div className="flex items-center justify-between text-xs text-muted-2">
        <span>
          Máx <span className="text-muted">{formatNumber(asset.high, { maximumFractionDigits: 2 })}</span>
        </span>
        <span>
          Mín <span className="text-muted">{formatNumber(asset.low, { maximumFractionDigits: 2 })}</span>
        </span>
      </div>
      <div className="text-xs text-muted-2">
        Volume <span className="text-muted">{asset.volume}</span>
      </div>
    </Link>
  );
}
