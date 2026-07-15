import { Container } from "@/components/ui/Container";

interface PlaceholderPageProps {
  title: string;
  description?: string;
}

/**
 * Página placeholder mínima para rotas de fases futuras. Fixa a URL
 * amigável e a estrutura de navegação já nesta fase 1, sem implementar
 * conteúdo — cada rota será desenvolvida em fases posteriores.
 */
export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <section className="section-y min-h-[60vh]">
      <Container className="flex flex-col items-start gap-4">
        <span className="rounded-full border border-border-subtle-strong bg-surface px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold">
          Em breve
        </span>
        <h1 className="font-display text-h1 font-semibold text-foreground">{title}</h1>
        <p className="max-w-xl text-base leading-relaxed text-muted">
          {description ?? "Esta seção está em construção e chegará em uma próxima fase da plataforma."}
        </p>
      </Container>
    </section>
  );
}
