"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, TrendingUp } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { searchTerms } from "@/lib/data/search-terms";
import { useDebounce } from "@/hooks/useDebounce";
import { cn } from "@/lib/utils";

export function SmartSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);

  const debouncedQuery = useDebounce(query, 150);

  const suggestions = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    if (!q) return searchTerms.slice(0, 8);
    return searchTerms.filter((item) => item.term.toLowerCase().includes(q)).slice(0, 8);
  }, [debouncedQuery]);

  const showSuggestions = isFocused && suggestions.length > 0;

  function goTo(href: string) {
    setIsFocused(false);
    inputRef.current?.blur();
    router.push(href);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (!showSuggestions) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % suggestions.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1));
    } else if (event.key === "Enter") {
      event.preventDefault();
      const target = suggestions[activeIndex] ?? suggestions[0];
      if (target) goTo(target.href);
    } else if (event.key === "Escape") {
      setIsFocused(false);
    }
  }

  return (
    <div className="relative mx-auto w-full max-w-2xl">
      <div className="relative">
        <Search
          size={20}
          className="pointer-events-none absolute left-6 top-1/2 -translate-y-1/2 text-muted-2"
        />
        <Input
          ref={inputRef}
          variant="search-lg"
          placeholder="Pesquise qualquer investimento..."
          className="pl-14"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(-1);
          }}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 120)}
          onKeyDown={handleKeyDown}
          aria-label="Pesquisar investimentos"
          aria-expanded={showSuggestions}
          aria-autocomplete="list"
          role="combobox"
        />
      </div>

      <AnimatePresence>
        {showSuggestions && (
          <motion.ul
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            className="glass absolute left-0 right-0 top-[calc(100%+0.75rem)] z-20 max-h-80 overflow-y-auto rounded-2xl p-2 shadow-2xl"
            role="listbox"
          >
            {suggestions.map((item, index) => (
              <li key={item.term} role="option" aria-selected={index === activeIndex}>
                <button
                  type="button"
                  className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left transition-colors",
                    index === activeIndex ? "bg-gold-soft" : "hover:bg-white/5"
                  )}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => goTo(item.href)}
                >
                  <span className="flex items-center gap-3">
                    <TrendingUp size={15} className="text-gold" />
                    <span className="text-sm font-medium text-foreground">{item.term}</span>
                  </span>
                  <span className="text-xs text-muted-2">{item.category}</span>
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
