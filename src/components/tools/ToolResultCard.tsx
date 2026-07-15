import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ToolResultCardProps {
  label: string;
  value: string;
  tone?: "gold" | "default";
  className?: string;
  children?: ReactNode;
}

/**
 * Card de resultado destacado, usado por todas as calculadoras para
 * mostrar o valor principal calculado em tempo real.
 */
export function ToolResultCard({ label, value, tone = "default", className, children }: ToolResultCardProps) {
  return (
    <div className={cn("rounded-2xl border border-border-subtle bg-surface p-6", className)}>
      <p className="text-xs font-medium uppercase tracking-[0.15em] text-muted-2">{label}</p>
      <p className={cn("mt-2 font-display text-2xl font-semibold", tone === "gold" ? "text-gold" : "text-foreground")}>
        {value}
      </p>
      {children}
    </div>
  );
}
