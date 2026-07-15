import Link from "next/link";
import { Clock } from "lucide-react";
import type { NewsArticle } from "@/lib/types/news";
import { newsCategories } from "@/lib/data/news-categories";
import { GeometricIllustration } from "@/components/shared/GeometricIllustration";
import { cn } from "@/lib/utils";

interface NewsCardProps {
  news: NewsArticle;
  size?: "default" | "featured";
}

/**
 * Card de notícia reutilizável em grids (índice + relacionados). Segue o
 * mesmo padrão visual do `ArticleCard` do Centro de Aprendizado, com
 * categoria, título editorial, dek e tempo de publicação/leitura.
 */
export function NewsCard({ news, size = "default" }: NewsCardProps) {
  const category = newsCategories.find((c) => c.slug === news.category);

  return (
    <Link
      href={`/noticias/${news.slug}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-gold/40",
        size === "featured" && "md:col-span-1"
      )}
    >
      <GeometricIllustration
        variant={news.coverVariant}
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
          {news.title}
        </h3>
        <p className="line-clamp-2 flex-1 text-sm leading-relaxed text-muted">{news.dek}</p>
        <div className="mt-1 flex items-center gap-3 text-xs text-muted-2">
          <span>{news.publishedLabel}</span>
          <span className="flex items-center gap-1.5">
            <Clock size={13} />
            {news.readingTimeMinutes} min de leitura
          </span>
        </div>
      </div>
    </Link>
  );
}
