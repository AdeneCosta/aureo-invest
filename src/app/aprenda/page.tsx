import type { Metadata } from "next";
import { LearnLibrary } from "@/components/learn/LearnLibrary";
import { articles } from "@/lib/data/articles";
import { articleCategories } from "@/lib/data/article-categories";

export const metadata: Metadata = {
  title: "Aprenda",
  description:
    "O centro de aprendizado do Áureo Invest — artigos sobre investimentos, economia e mercado financeiro, do básico ao avançado.",
};

export default function AprendaPage() {
  return <LearnLibrary articles={articles} categories={articleCategories} />;
}
