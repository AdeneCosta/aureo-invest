"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Input } from "@/components/ui/Input";
import { CategoryFilterBar } from "@/components/learn/CategoryFilterBar";
import { ArticleCard } from "@/components/learn/ArticleCard";
import { useDebounce } from "@/hooks/useDebounce";
import type { Article, ArticleCategorySlug } from "@/lib/types/article";
import type { ArticleCategoryMeta } from "@/lib/types/article";
import { getFeaturedArticles } from "@/lib/data/articles";

interface LearnLibraryProps {
  articles: Article[];
  categories: ArticleCategoryMeta[];
}

/**
 * Orquestra a página índice /aprenda: hero editorial, artigos em
 * destaque, filtro por categoria + busca client-side, grid completo com
 * estado vazio elegante para categorias ainda sem conteúdo.
 */
export function LearnLibrary({ articles, categories }: LearnLibraryProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<ArticleCategorySlug | null>(null);
  const debouncedQuery = useDebounce(query, 200);

  const featured = useMemo(() => getFeaturedArticles(3), []);

  const filtered = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCategory = !activeCategory || article.category === activeCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.dek.toLowerCase().includes(q) ||
        article.tags.some((tag) => tag.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [articles, activeCategory, debouncedQuery]);

  const activeCategoryMeta = categories.find((c) => c.slug === activeCategory);

  return (
    <>
      <section className="section-y relative overflow-hidden bg-background pt-32 md:pt-40">
        <div className="pointer-events-none absolute -left-32 -top-24 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Centro de Aprendizado
            </span>
            <h1 className="mt-4 max-w-2xl font-display text-h1 font-semibold leading-tight text-foreground">
              Aprenda a investir sem pressa e sem jargão
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
              Uma biblioteca viva sobre investimentos, economia e mercado financeiro — do primeiro
              aporte até conceitos avançados, explicados de um jeito que você realmente entende.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative mt-10 max-w-xl"
          >
            <Search size={18} className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-muted-2" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Busque por um tema, ex: dividendos, FIIs, IR..."
              className="pl-12"
              aria-label="Buscar artigos"
            />
          </motion.div>
        </Container>
      </section>

      {featured.length > 0 && !query && !activeCategory && (
        <section className="section-y border-t border-border-subtle">
          <Container>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Destaques
            </span>
            <h2 className="mt-3 font-display text-h2 font-semibold text-foreground">
              Para começar por aqui
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {featured.map((article) => (
                <ArticleCard key={article.slug} article={article} size="featured" />
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="section-y border-t border-border-subtle bg-surface/40">
        <Container>
          <CategoryFilterBar
            categories={categories}
            activeSlug={activeCategory}
            onChange={setActiveCategory}
          />

          <AnimatePresence mode="wait">
            {filtered.length > 0 ? (
              <motion.div
                key={`${activeCategory}-${debouncedQuery}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="mt-10 grid gap-6 md:grid-cols-3"
              >
                {filtered.map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-10 flex flex-col items-center gap-4 rounded-2xl border border-border-subtle bg-surface px-6 py-16 text-center"
              >
                <p className="font-display text-lg font-semibold text-foreground">
                  {activeCategoryMeta
                    ? `Novos artigos de ${activeCategoryMeta.label} chegando em breve`
                    : "Nenhum artigo encontrado para essa busca"}
                </p>
                <p className="max-w-md text-sm leading-relaxed text-muted">
                  {activeCategoryMeta
                    ? "Estamos preparando conteúdo educativo completo para esta categoria. Enquanto isso, explore os temas já disponíveis."
                    : "Tente buscar por outro termo ou explore as categorias disponíveis abaixo."}
                </p>
                <button
                  onClick={() => {
                    setActiveCategory(null);
                    setQuery("");
                  }}
                  className="mt-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-90"
                >
                  Ver todos os artigos
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </Container>
      </section>
    </>
  );
}
