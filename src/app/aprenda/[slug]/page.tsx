import type { Metadata } from "next";
import { PlaceholderDetailPage } from "@/components/shared/PlaceholderDetailPage";
import { ArticleDetailPage } from "@/components/learn/ArticleDetailPage";
import { getArticleBySlug } from "@/lib/data/articles";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (article) {
    return { title: article.title, description: article.dek };
  }
  return { title: slug.replace(/-/g, " ") };
}

export default async function AprendaArtigoPage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (article) {
    return <ArticleDetailPage article={article} />;
  }

  return (
    <PlaceholderDetailPage
      title={slug.replace(/-/g, " ")}
      description="Este conteúdo do centro de aprendizado está em construção."
      discoveryEyebrow="Você também pode gostar de"
      discoveryTitle="Continue aprendendo"
      discoveryDescription="Enquanto este artigo é preparado, descubra outros conceitos que caminham junto com este tema."
      excludeDiscoveryId="juros-compostos"
    />
  );
}
