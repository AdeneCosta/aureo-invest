import Link from "next/link";
import { Clock } from "lucide-react";
import type { Article } from "@/lib/types/article";
import { articleCategories } from "@/lib/data/article-categories";
import { ArticleIllustration } from "@/components/learn/ArticleIllustration";
import { cn } from "@/lib/utils";

interface ArticleCardProps {
  article: Article;
  size?: "default" | "featured";
}

/**
 * Card de artigo reutilizável em grids (índice + relacionados). Combina
 * ilustração geométrica, categoria, título editorial, dek e tempo de
 * leitura, com hover elegante (translateY + glow dourado).
 */
export function ArticleCard({ article, size = "default" }: ArticleCardProps) {
  const category = articleCategories.find((c) => c.slug === article.category);

  return (
    <Link
      href={`/aprenda/${article.slug}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-gold/40",
        size === "featured" && "md:col-span-1"
      )}
    >
      <ArticleIllustration
        variant={article.coverVariant}
        className={cn("aspect-[16/9]", size === "featured" && "aspect-[16/10]")}
      />
      <div className="flex flex-1 flex-col gap-3 p-6">
        {category && (
          <span className="inline-flex w-fit rounded-full bg-gold-soft px-3 py-1 text-xs font-medium text-gold">
            {category.label}
          </span>
        )}
        <h3
          className={cn(
            "font-display font-semibold leading-snug text-foreground",
            size === "featured" ? "text-xl" : "text-lg"
          )}
        >
          {article.title}
        </h3>
        <p className="line-clamp-2 flex-1 text-sm leading-relaxed text-muted">{article.dek}</p>
        <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-2">
          <Clock size={13} />
          {article.readingTimeMinutes} min de leitura
        </div>
      </div>
    </Link>
  );
}
