"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Input } from "@/components/ui/Input";
import { NewsCategoryFilterBar } from "@/components/news/NewsCategoryFilterBar";
import { NewsCard } from "@/components/news/NewsCard";
import { useDebounce } from "@/hooks/useDebounce";
import type { NewsArticle, NewsCategorySlug, NewsCategoryMeta } from "@/lib/types/news";
import { getFeaturedNews } from "@/lib/data/news";

interface NewsLibraryProps {
  news: NewsArticle[];
  categories: NewsCategoryMeta[];
}

/**
 * Orquestra a página índice /noticias: hero editorial, notícias em
 * destaque, filtro por categoria + busca client-side, grid completo com
 * estado vazio elegante para categorias ainda sem conteúdo.
 */
export function NewsLibrary({ news, categories }: NewsLibraryProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<NewsCategorySlug | null>(null);
  const debouncedQuery = useDebounce(query, 200);

  const featured = useMemo(() => getFeaturedNews(3), []);

  const filtered = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    return news.filter((item) => {
      const matchesCategory = !activeCategory || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.dek.toLowerCase().includes(q) ||
        item.tags.some((tag) => tag.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [news, activeCategory, debouncedQuery]);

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
              Notícias
            </span>
            <h1 className="mt-4 max-w-2xl font-display text-h1 font-semibold leading-tight text-foreground">
              O mercado, explicado em tempo real
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
              As principais notícias de economia, empresas e mercados — com contexto, impacto
              esperado e ativos relacionados, não apenas manchetes soltas.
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
              placeholder="Busque por um tema, ex: juros, bitcoin, petrobras..."
              className="pl-12"
              aria-label="Buscar notícias"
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
              O que está movendo o mercado agora
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {featured.map((item) => (
                <NewsCard key={item.slug} news={item} size="featured" />
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="section-y border-t border-border-subtle bg-surface/40">
        <Container>
          <NewsCategoryFilterBar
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
                {filtered.map((item) => (
                  <NewsCard key={item.slug} news={item} />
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
                    ? `Novas notícias de ${activeCategoryMeta.label} chegando em breve`
                    : "Nenhuma notícia encontrada para essa busca"}
                </p>
                <p className="max-w-md text-sm leading-relaxed text-muted">
                  {activeCategoryMeta
                    ? "Estamos preparando cobertura completa para esta categoria. Enquanto isso, explore as notícias já disponíveis."
                    : "Tente buscar por outro termo ou explore as categorias disponíveis abaixo."}
                </p>
                <button
                  onClick={() => {
                    setActiveCategory(null);
                    setQuery("");
                  }}
                  className="mt-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-90"
                >
                  Ver todas as notícias
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </Container>
      </section>
    </>
  );
}
