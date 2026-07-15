import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: "positive" | "negative" | "neutral";
  children: ReactNode;
}

const toneClasses: Record<NonNullable<BadgeProps["tone"]>, string> = {
  positive: "bg-success/10 text-success",
  negative: "bg-danger/10 text-danger",
  neutral: "bg-white/5 text-muted",
};

export function Badge({ tone = "neutral", className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium tabular-nums",
        toneClasses[tone],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
