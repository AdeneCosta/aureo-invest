import { Container } from "@/components/ui/Container";
import { RelatedContentGrid } from "@/components/shared/RelatedContentGrid";
import { getDiscoveryItems } from "@/lib/data/discovery";

interface PlaceholderDetailPageProps {
  title: string;
  description?: string;
  /** Rótulo da seção de descoberta, varia por tipo de página (ex.: "Continue explorando" para ativos, "Você também pode gostar de" para artigos). */
  discoveryEyebrow: string;
  discoveryTitle: string;
  discoveryDescription?: string;
  /** Id do item mock a excluir da lista de descoberta, para não repetir o próprio assunto. */
  excludeDiscoveryId?: string;
}

/**
 * Template para páginas de ENTIDADE INDIVIDUAL (um ativo específico, um
 * artigo específico) — diferente de PlaceholderPage, que serve páginas de
 * categoria/índice. Já nasce com a seção de descoberta/related content
 * estruturalmente presente (RelatedContentGrid), garantindo que nenhuma
 * página da plataforma seja um "beco sem saída": o usuário sempre tem para
 * onde continuar navegando. O conteúdo principal completo (dados reais,
 * storytelling, gráficos) chega em fases futuras — aqui fixamos a
 * arquitetura de informação.
 */
export function PlaceholderDetailPage({
  title,
  description,
  discoveryEyebrow,
  discoveryTitle,
  discoveryDescription,
  excludeDiscoveryId,
}: PlaceholderDetailPageProps) {
  const relatedItems = getDiscoveryItems(excludeDiscoveryId, 3);

  return (
    <>
      <section className="section-y min-h-[50vh]">
        <Container className="flex flex-col items-start gap-4">
          <span className="rounded-full border border-border-subtle-strong bg-surface px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold">
            Em breve
          </span>
          <h1 className="font-display text-h1 font-semibold capitalize text-foreground">
            {title}
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-muted">
            {description ?? "Este conteúdo está em construção e chegará em uma próxima fase da plataforma."}
          </p>
        </Container>
      </section>

      <section className="section-y border-t border-border-subtle bg-surface/40">
        <Container>
          <RelatedContentGrid
            eyebrow={discoveryEyebrow}
            title={discoveryTitle}
            description={discoveryDescription}
            items={relatedItems}
            columns={3}
          />
        </Container>
      </section>
    </>
  );
}
