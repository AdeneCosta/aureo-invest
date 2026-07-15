import { Sparkles } from "lucide-react";
import { Card } from "@/components/ui/Card";

interface AssetFactsProps {
  facts: string[];
}

/**
 * Grid de curiosidades em cards compactos com efeito glass — tom mais
 * leve e editorial, reforçando a sensação de descoberta.
 */
export function AssetFacts({ facts }: AssetFactsProps) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {facts.map((fact, i) => (
        <Card key={i} variant="glass" className="flex flex-col gap-4">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-soft text-gold">
            <Sparkles size={16} />
          </span>
          <p className="text-sm leading-relaxed text-muted">{fact}</p>
        </Card>
      ))}
    </div>
  );
}
