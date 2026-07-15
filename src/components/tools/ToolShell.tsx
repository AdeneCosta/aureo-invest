import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import type { ToolMeta } from "@/lib/types/tool";

interface ToolShellProps {
  tool: ToolMeta;
  children: ReactNode;
}

/**
 * Layout compartilhado por todas as calculadoras: cabeçalho editorial +
 * link de volta ao hub + slot para o corpo (inputs/resultado/gráfico de
 * cada calculadora específica).
 */
export function ToolShell({ tool, children }: ToolShellProps) {
  return (
    <section className="section-y min-h-screen pt-32 md:pt-40">
      <Container className="max-w-4xl">
        <Link
          href="/ferramentas"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-gold"
        >
          <ArrowLeft size={15} />
          Todas as ferramentas
        </Link>

        <h1 className="mt-6 font-display text-h1 font-semibold leading-tight text-foreground">
          {tool.title}
        </h1>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">{tool.description}</p>

        <div className="mt-10">{children}</div>
      </Container>
    </section>
  );
}
