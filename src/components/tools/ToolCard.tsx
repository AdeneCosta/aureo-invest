import Link from "next/link";
import {
  TrendingUp,
  PiggyBank,
  LineChart,
  Percent,
  Wallet,
  Coins,
  ArrowLeftRight,
  Bitcoin,
  type LucideIcon,
} from "lucide-react";
import type { ToolMeta } from "@/lib/types/tool";

const iconMap: Record<string, LucideIcon> = {
  TrendingUp,
  PiggyBank,
  LineChart,
  Percent,
  Wallet,
  Coins,
  ArrowLeftRight,
  Bitcoin,
};

interface ToolCardProps {
  tool: ToolMeta;
}

/**
 * Card de ferramenta no hub `/ferramentas`, com ícone, título e descrição
 * curta — hover elegante consistente com os demais cards do site.
 */
export function ToolCard({ tool }: ToolCardProps) {
  const Icon = iconMap[tool.icon] ?? TrendingUp;

  return (
    <Link
      href={`/ferramentas/${tool.slug}`}
      className="group flex flex-col gap-4 rounded-2xl border border-border-subtle bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-soft text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-background">
        <Icon size={20} />
      </div>
      <div>
        <h3 className="font-display text-lg font-semibold text-foreground">{tool.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{tool.description}</p>
      </div>
    </Link>
  );
}
