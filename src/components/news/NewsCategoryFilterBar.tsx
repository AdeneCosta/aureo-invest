"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { NewsCategoryMeta, NewsCategorySlug } from "@/lib/types/news";

interface NewsCategoryFilterBarProps {
  categories: NewsCategoryMeta[];
  activeSlug: NewsCategorySlug | null;
  onChange: (slug: NewsCategorySlug | null) => void;
}

/**
 * Pills de categoria com scroll horizontal em mobile e indicador ativo
 * animado via Framer Motion (layoutId) — mesmo padrão do `CategoryFilterBar`
 * do Centro de Aprendizado.
 */
export function NewsCategoryFilterBar({ categories, activeSlug, onChange }: NewsCategoryFilterBarProps) {
  return (
    <nav className="flex gap-1 overflow-x-auto rounded-full border border-border-subtle bg-surface p-1 no-scrollbar">
      <FilterPill label="Todas" active={activeSlug === null} onClick={() => onChange(null)} />
      {categories.map((category) => (
        <FilterPill
          key={category.slug}
          label={category.label}
          active={activeSlug === category.slug}
          onClick={() => onChange(category.slug)}
        />
      ))}
    </nav>
  );
}

function FilterPill({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative shrink-0 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-200",
        active ? "text-background" : "text-muted hover:text-foreground"
      )}
    >
      {active && (
        <motion.span
          layoutId="news-category-filter-active"
          className="absolute inset-0 rounded-full bg-gold"
          transition={{ type: "spring", stiffness: 350, damping: 30 }}
        />
      )}
      <span className="relative z-10">{label}</span>
    </button>
  );
}
