import { forwardRef } from "react";
import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  variant?: "default" | "search-lg";
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ variant = "default", className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "w-full rounded-full border border-border-subtle-strong bg-surface text-foreground placeholder:text-muted-2 outline-none transition-all duration-300 focus:border-gold focus:ring-2 focus:ring-gold-soft",
          variant === "default" && "h-11 px-4 text-sm",
          variant === "search-lg" && "h-16 px-7 text-lg md:text-xl",
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";
