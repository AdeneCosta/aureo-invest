"use client";

import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GeometricIllustration } from "@/components/shared/GeometricIllustration";
import { newsCategories } from "@/lib/data/news-categories";
import type { NewsArticle } from "@/lib/types/news";

interface NewsHeroProps {
  news: NewsArticle;
}

/**
 * Cabeçalho editorial da notícia: categoria, título, dek, tempo de
 * publicação/leitura e ilustração de capa.
 */
export function NewsHero({ news }: NewsHeroProps) {
  const category = newsCategories.find((c) => c.slug === news.category);

  return (
    <section className="section-y relative overflow-hidden bg-background pt-32 md:pt-40">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <Container className="relative z-10 grid gap-10 md:grid-cols-[1.3fr_1fr] md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {category && (
            <span className="rounded-full border border-border-subtle-strong bg-surface px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold">
              {category.label}
            </span>
          )}
          <h1 className="mt-6 font-display text-h1 font-semibold leading-tight text-foreground">
            {news.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{news.dek}</p>
          <div className="mt-6 flex items-center gap-4 text-sm text-muted-2">
            <span>{news.publishedLabel}</span>
            <span className="flex items-center gap-1.5">
              <Clock size={15} />
              {news.readingTimeMinutes} min de leitura
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <GeometricIllustration variant={news.coverVariant} className="aspect-[4/3] w-full" />
        </motion.div>
      </Container>
    </section>
  );
}
