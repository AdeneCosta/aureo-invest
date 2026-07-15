import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardVariant = "glass" | "solid";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  children: ReactNode;
}

export function Card({ variant = "solid", className, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border-subtle p-6 transition-colors duration-300",
        variant === "glass" ? "glass" : "bg-surface",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
