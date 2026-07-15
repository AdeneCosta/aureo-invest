import { Container } from "@/components/ui/Container";
import { RelatedContentGrid } from "@/components/shared/RelatedContentGrid";
import { getRelatedGlossaryTerms } from "@/lib/data/glossary";
import type { GlossaryTerm } from "@/lib/types/glossary";

interface GlossaryTermPageProps {
  term: GlossaryTerm;
}

const categoryLabels: Record<GlossaryTerm["category"], string> = {
  indicadores: "Indicadores",
  "renda-fixa": "Renda Fixa",
  "renda-variavel": "Renda Variável",
  macroeconomia: "Macroeconomia",
  mercado: "Mercado",
};

/**
 * Página individual de termo do glossário: explicação em linguagem
 * simples + exemplo prático + termos relacionados, seguindo o mesmo
 * padrão visual das demais páginas de detalhe do site.
 */
export function GlossaryTermPage({ term }: GlossaryTermPageProps) {
  const relatedItems = getRelatedGlossaryTerms(term, 3);

  return (
    <>
      <section className="section-y pt-32 md:pt-40">
        <Container className="max-w-3xl">
          <span className="rounded-full border border-border-subtle-strong bg-surface px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold">
            {categoryLabels[term.category]}
          </span>
          <h1 className="mt-6 font-display text-h1 font-semibold leading-tight text-foreground">
            {term.term}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{term.shortDefinition}</p>

          <div className="mt-10 flex flex-col gap-8">
            <div>
              <h2 className="font-display text-lg font-semibold text-foreground">O que significa</h2>
              <p className="mt-3 text-base leading-relaxed text-muted">{term.explanation}</p>
            </div>

            <div className="rounded-2xl border border-gold/20 bg-gold-soft p-6">
              <h2 className="font-display text-base font-semibold text-foreground">Exemplo prático</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{term.example}</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-y border-t border-border-subtle bg-surface/40">
        <Container>
          <RelatedContentGrid
            eyebrow="Você também pode gostar de"
            title="Continue explorando o glossário"
            description="Outros termos relacionados que ajudam a completar o entendimento."
            items={relatedItems}
            columns={3}
          />
        </Container>
      </section>
    </>
  );
}
