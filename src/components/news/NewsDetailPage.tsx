import { Container } from "@/components/ui/Container";
import { RelatedContentGrid } from "@/components/shared/RelatedContentGrid";
import { ArticleBody } from "@/components/learn/ArticleBody";
import { NewsHero } from "@/components/news/NewsHero";
import { MarketImpactPanel } from "@/components/news/MarketImpactPanel";
import { RelatedAssetsRow } from "@/components/news/RelatedAssetsRow";
import { getRelatedNews } from "@/lib/data/news";
import type { NewsArticle } from "@/lib/types/news";

interface NewsDetailPageProps {
  news: NewsArticle;
}

/**
 * Orquestrador do template completo de página de notícia: hero editorial,
 * corpo em blocos (reaproveitando `ArticleBody` do Centro de Aprendizado),
 * painel de impactos nos mercados, ativos relacionados e, ao final, a
 * seção de descoberta "Você também pode gostar de".
 */
export function NewsDetailPage({ news }: NewsDetailPageProps) {
  const relatedItems = getRelatedNews(news, 3);
  const hasSidePanels = news.marketImpacts.length > 0 || (news.relatedAssets?.length ?? 0) > 0;

  return (
    <>
      <NewsHero news={news} />
      <ArticleBody body={news.body} />

      {hasSidePanels && (
        <section className="border-t border-border-subtle bg-surface/40 pb-16 md:pb-24">
          <Container className="max-w-3xl">
            <div className="grid gap-6 md:grid-cols-2">
              <MarketImpactPanel impacts={news.marketImpacts} />
              <RelatedAssetsRow assets={news.relatedAssets ?? []} />
            </div>
          </Container>
        </section>
      )}

      <section className="section-y border-t border-border-subtle">
        <Container>
          <RelatedContentGrid
            eyebrow="Você também pode gostar de"
            title="Continue por dentro do mercado"
            description="Outras notícias e temas relacionados ao que está acontecendo agora."
            items={relatedItems}
            columns={3}
          />
        </Container>
      </section>
    </>
  );
}
