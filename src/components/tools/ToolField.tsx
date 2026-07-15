import type { ReactNode } from "react";

interface ToolFieldProps {
  label: string;
  suffix?: string;
  children: ReactNode;
}

/**
 * Wrapper de campo de formulário reutilizado por todas as calculadoras:
 * label + slot de input + sufixo opcional (ex: "%", "anos").
 */
export function ToolField({ label, suffix, children }: ToolFieldProps) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-medium text-muted">{label}</span>
      <div className="flex items-center gap-2">
        {children}
        {suffix && <span className="text-sm text-muted-2">{suffix}</span>}
      </div>
    </label>
  );
}
