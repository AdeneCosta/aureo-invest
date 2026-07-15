import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { RelatedNewsItem } from "@/lib/types/asset-detail";

interface AssetNewsProps {
  items: RelatedNewsItem[];
}

/**
 * Lista de notícias relacionadas (mock) — cards com hover elegante,
 * reforçando a sensação de que o mercado está "vivo" em torno do ativo.
 */
export function AssetNews({ items }: AssetNewsProps) {
  return (
    <div className="flex flex-col gap-4">
      {items.map((item) => (
        <Link
          key={item.title}
          href={item.href}
          className="group flex flex-col justify-between gap-3 rounded-2xl border border-border-subtle bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 sm:flex-row sm:items-center"
        >
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-2">{item.date}</p>
            <h3 className="mt-2 font-display text-base font-semibold text-foreground">
              {item.title}
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{item.summary}</p>
          </div>
          <ArrowUpRight
            size={18}
            className="shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </Link>
      ))}
    </div>
  );
}
