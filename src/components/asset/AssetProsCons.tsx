import { CheckCircle2, AlertTriangle } from "lucide-react";
import { Card } from "@/components/ui/Card";

interface AssetProsConsProps {
  advantages: string[];
  risks: string[];
}

/**
 * Grid 2 colunas: Vantagens (tom success) e Riscos (tom danger) — visual
 * claro e escaneável, sem virar uma lista burocrática.
 */
export function AssetProsCons({ advantages, risks }: AssetProsConsProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card className="border-success/20">
        <div className="flex items-center gap-2 text-success">
          <CheckCircle2 size={20} />
          <h3 className="font-display text-lg font-semibold">Vantagens</h3>
        </div>
        <ul className="mt-5 flex flex-col gap-4">
          {advantages.map((item, i) => (
            <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-success" />
              {item}
            </li>
          ))}
        </ul>
      </Card>

      <Card className="border-danger/20">
        <div className="flex items-center gap-2 text-danger">
          <AlertTriangle size={20} />
          <h3 className="font-display text-lg font-semibold">Riscos</h3>
        </div>
        <ul className="mt-5 flex flex-col gap-4">
          {risks.map((item, i) => (
            <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-danger" />
              {item}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
