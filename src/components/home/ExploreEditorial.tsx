import { homeDiscoveryItems } from "@/lib/data/discovery";
import { RelatedContentGrid } from "@/components/shared/RelatedContentGrid";
import { Container } from "@/components/ui/Container";

/**
 * Seção editorial obrigatória da Home, pensada para estimular curiosidade
 * e navegação exploratória (não é apenas uma lista de links). Compõe o
 * componente reutilizável RelatedContentGrid com copy editorial e dados
 * mock desta fase — em fases futuras cada página poderá alimentar o mesmo
 * componente com seus próprios itens relacionados.
 */
export function ExploreEditorial() {
  return (
    <section className="section-y border-t border-border-subtle bg-surface/40">
      <Container>
        <RelatedContentGrid
          eyebrow="Explore"
          title="Curiosidades que valem o seu tempo"
          description="Histórias e conceitos que explicam por trás dos números — para você entender antes de investir."
          items={homeDiscoveryItems}
          columns={3}
        />
      </Container>
    </section>
  );
}
