import type { Metadata } from "next";
import { PlaceholderDetailPage } from "@/components/shared/PlaceholderDetailPage";
import { NewsDetailPage } from "@/components/news/NewsDetailPage";
import { getNewsBySlug } from "@/lib/data/news";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const news = getNewsBySlug(slug);
  if (news) {
    return { title: news.title, description: news.dek };
  }
  return { title: slug.replace(/-/g, " ") };
}

export default async function NoticiaPage({ params }: Props) {
  const { slug } = await params;
  const news = getNewsBySlug(slug);

  if (news) {
    return <NewsDetailPage news={news} />;
  }

  return (
    <PlaceholderDetailPage
      title={slug.replace(/-/g, " ")}
      description="Esta notícia está em construção."
      discoveryEyebrow="Você também pode gostar de"
      discoveryTitle="Continue por dentro do mercado"
      discoveryDescription="Enquanto esta notícia é preparada, veja outros temas relacionados ao que está acontecendo agora."
      excludeDiscoveryId="renda-fixa-risco"
    />
  );
}
