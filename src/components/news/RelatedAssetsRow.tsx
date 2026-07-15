import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { RelatedAssetLink } from "@/lib/types/news";

interface RelatedAssetsRowProps {
  assets: RelatedAssetLink[];
}

/**
 * Cards pequenos linkando para páginas de ativo relacionadas à notícia —
 * cross-navigation real entre a cobertura de mercado e as páginas de
 * ativo já implementadas (Fase 2).
 */
export function RelatedAssetsRow({ assets }: RelatedAssetsRowProps) {
  if (assets.length === 0) return null;

  return (
    <div className="rounded-2xl border border-border-subtle bg-surface p-6">
      <h3 className="font-display text-base font-semibold text-foreground">Ativos relacionados</h3>
      <div className="mt-5 flex flex-col gap-2">
        {assets.map((asset) => (
          <Link
            key={asset.href}
            href={asset.href}
            className="group flex items-center justify-between rounded-xl border border-border-subtle px-4 py-3 transition-colors duration-200 hover:border-gold/40 hover:bg-gold-soft"
          >
            <div>
              <p className="text-sm font-semibold text-foreground">{asset.symbol}</p>
              <p className="text-xs text-muted-2">{asset.name}</p>
            </div>
            <ArrowUpRight size={16} className="text-gold transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        ))}
      </div>
    </div>
  );
}
