import type { Metadata } from "next";
import { NewsLibrary } from "@/components/news/NewsLibrary";
import { newsArticles } from "@/lib/data/news";
import { newsCategories } from "@/lib/data/news-categories";

export const metadata: Metadata = {
  title: "Notícias",
  description:
    "As principais notícias do mercado financeiro, atualizadas e explicadas — com impacto nos mercados e ativos relacionados.",
};

export default function NoticiasPage() {
  return <NewsLibrary news={newsArticles} categories={newsCategories} />;
}
