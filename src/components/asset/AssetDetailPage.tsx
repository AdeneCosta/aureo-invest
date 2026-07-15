import { Container } from "@/components/ui/Container";
import { RelatedContentGrid } from "@/components/shared/RelatedContentGrid";
import { getDiscoveryItems } from "@/lib/data/discovery";
import { AssetHero } from "@/components/asset/AssetHero";
import { AssetStickyNav } from "@/components/asset/AssetStickyNav";
import { AssetPriceChart } from "@/components/asset/AssetPriceChart";
import { AssetSection } from "@/components/asset/AssetSection";
import { AssetProsCons } from "@/components/asset/AssetProsCons";
import { AssetEvents } from "@/components/asset/AssetEvents";
import { AssetFacts } from "@/components/asset/AssetFacts";
import { AssetNews } from "@/components/asset/AssetNews";
import { AssetFAQ } from "@/components/asset/AssetFAQ";
import type { AssetDetail } from "@/lib/types/asset-detail";

interface AssetDetailPageProps {
  asset: AssetDetail;
}

/**
 * Orquestrador do template completo de página de ativo individual.
 * Recebe um AssetDetail já resolvido e monta a experiência editorial
 * completa: hero, gráfico, sub-nav sticky com scrollspy, seções de
 * conteúdo com reveal-on-scroll, vantagens/riscos, eventos, curiosidades,
 * notícias, FAQ e, por fim, a seção de descoberta "Continue explorando".
 */
export function AssetDetailPage({ asset }: AssetDetailPageProps) {
  const relatedItems = getDiscoveryItems(asset.discoveryExcludeId, 3);

  return (
    <>
      <AssetHero asset={asset} />
      <AssetStickyNav />
      <AssetPriceChart asset={asset} />

      <AssetSection id="resumo" eyebrow="Resumo" title="Em poucas palavras">
        <p className="max-w-2xl text-base leading-relaxed text-muted">{asset.summary}</p>
      </AssetSection>

      <AssetSection id="como-funciona" eyebrow="Entenda" title="O que é e como funciona">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="font-display text-lg font-semibold text-foreground">O que é</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{asset.whatIsIt}</p>
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold text-foreground">Como funciona</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{asset.howItWorks}</p>
          </div>
        </div>
      </AssetSection>

      <AssetSection id="historia" eyebrow="Origem" title="Quem criou e a história por trás">
        <p className="max-w-2xl text-base leading-relaxed text-muted">{asset.history}</p>
      </AssetSection>

      <AssetSection id="como-investir" eyebrow="Na prática" title="Como investir">
        <p className="max-w-2xl text-base leading-relaxed text-muted">{asset.howToInvest}</p>
      </AssetSection>

      <AssetSection id="vantagens-riscos" eyebrow="Ponderando" title="Vantagens e riscos">
        <AssetProsCons advantages={asset.advantages} risks={asset.risks} />
      </AssetSection>

      <AssetSection id="eventos" eyebrow="Linha do tempo" title="Eventos importantes">
        <AssetEvents events={asset.keyEvents} />
      </AssetSection>

      <AssetSection id="curiosidades" eyebrow="Você sabia?" title="Curiosidades">
        <AssetFacts facts={asset.funFacts} />
      </AssetSection>

      <AssetSection id="noticias" eyebrow="Atualidades" title="Notícias relacionadas">
        <AssetNews items={asset.relatedNews} />
      </AssetSection>

      <AssetSection id="faq" eyebrow="Tire suas dúvidas" title="Perguntas frequentes">
        <AssetFAQ items={asset.faq} />
      </AssetSection>

      <section className="section-y border-t border-border-subtle bg-surface/40">
        <Container>
          <RelatedContentGrid
            eyebrow="Continue explorando"
            title="Outros temas que fazem sentido para você"
            description="O mercado não para aqui — continue descobrindo assuntos conectados a este."
            items={relatedItems}
            columns={3}
          />
        </Container>
      </section>
    </>
  );
}
