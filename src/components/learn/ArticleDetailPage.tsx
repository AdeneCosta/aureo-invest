import { Container } from "@/components/ui/Container";
import { RelatedContentGrid } from "@/components/shared/RelatedContentGrid";
import { ReadingProgressBar } from "@/components/learn/ReadingProgressBar";
import { ArticleHero } from "@/components/learn/ArticleHero";
import { ArticleBody } from "@/components/learn/ArticleBody";
import { getRelatedArticles } from "@/lib/data/articles";
import type { Article } from "@/lib/types/article";

interface ArticleDetailPageProps {
  article: Article;
}

/**
 * Orquestrador do template completo de página de artigo do Centro de
 * Aprendizado: barra de progresso de leitura, hero editorial, corpo em
 * blocos e, ao final, a seção de descoberta "Você também pode gostar de".
 */
export function ArticleDetailPage({ article }: ArticleDetailPageProps) {
  const relatedItems = getRelatedArticles(article, 3);

  return (
    <>
      <ReadingProgressBar />
      <ArticleHero article={article} />
      <ArticleBody body={article.body} />

      <section className="section-y border-t border-border-subtle bg-surface/40">
        <Container>
          <RelatedContentGrid
            eyebrow="Você também pode gostar de"
            title="Continue aprendendo"
            description="Outros conceitos que caminham junto com este tema."
            items={relatedItems}
            columns={3}
          />
        </Container>
      </section>
    </>
  );
}
