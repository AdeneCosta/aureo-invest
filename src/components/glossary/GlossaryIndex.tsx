"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Search, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Input } from "@/components/ui/Input";
import { useDebounce } from "@/hooks/useDebounce";
import type { GlossaryTerm } from "@/lib/types/glossary";

interface GlossaryIndexProps {
  terms: GlossaryTerm[];
}

/**
 * Índice A-Z navegável com busca instantânea. Client component: filtra
 * localmente (sem round-trip ao servidor) para dar sensação de busca
 * "inteligente" imediata, consistente com a barra de busca da Home.
 */
export function GlossaryIndex({ terms }: GlossaryIndexProps) {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 150);

  const filtered = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    const sorted = [...terms].sort((a, b) => a.term.localeCompare(b.term));
    if (!q) return sorted;
    return sorted.filter(
      (t) =>
        t.term.toLowerCase().includes(q) ||
        t.shortDefinition.toLowerCase().includes(q)
    );
  }, [terms, debouncedQuery]);

  const grouped = useMemo(() => {
    const map: Record<string, GlossaryTerm[]> = {};
    for (const term of filtered) {
      const letter = term.term[0].toUpperCase();
      if (!map[letter]) map[letter] = [];
      map[letter].push(term);
    }
    return map;
  }, [filtered]);

  const letters = Object.keys(grouped).sort();
  const allLetters = useMemo(
    () => [...new Set(terms.map((t) => t.term[0].toUpperCase()))].sort(),
    [terms]
  );

  return (
    <section className="section-y pt-32 md:pt-40">
      <Container>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          Glossário
        </span>
        <h1 className="mt-4 max-w-2xl font-display text-h1 font-semibold leading-tight text-foreground">
          Os termos do mercado financeiro, explicados de forma simples
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
          Busque um termo ou navegue pela letra inicial — cada verbete vem com exemplo prático,
          não apenas definição de dicionário.
        </p>

        <div className="relative mt-10 max-w-xl">
          <Search size={18} className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-muted-2" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busque por um termo, ex: CDI, P/L, ROE..."
            className="pl-12"
            aria-label="Buscar termo no glossário"
          />
        </div>

        <nav className="mt-8 flex flex-wrap gap-1.5">
          {allLetters.map((letter) => (
            <a
              key={letter}
              href={`#letter-${letter}`}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border-subtle text-xs font-medium text-muted transition-colors hover:border-gold/40 hover:text-gold"
            >
              {letter}
            </a>
          ))}
        </nav>

        <AnimatePresence mode="wait">
          {letters.length > 0 ? (
            <motion.div
              key={debouncedQuery}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-12 flex flex-col gap-10"
            >
              {letters.map((letter) => (
                <div key={letter} id={`letter-${letter}`}>
                  <h2 className="font-display text-2xl font-semibold text-gold">{letter}</h2>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {grouped[letter].map((term) => (
                      <Link
                        key={term.slug}
                        href={`/glossario/${term.slug}`}
                        className="group flex flex-col gap-1.5 rounded-xl border border-border-subtle bg-surface p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/40"
                      >
                        <div className="flex items-center justify-between">
                          <h3 className="font-display text-base font-semibold text-foreground">
                            {term.term}
                          </h3>
                          <ArrowUpRight
                            size={15}
                            className="text-gold opacity-0 transition-opacity group-hover:opacity-100"
                          />
                        </div>
                        <p className="line-clamp-2 text-sm leading-relaxed text-muted">
                          {term.shortDefinition}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.p
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-12 text-center text-muted"
            >
              Nenhum termo encontrado para essa busca.
            </motion.p>
          )}
        </AnimatePresence>
      </Container>
    </section>
  );
}
