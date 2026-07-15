"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import { assetSections } from "@/components/asset/asset-sections";

/**
 * Sub-navegação sticky com âncoras para todas as seções da página de
 * ativo, com scrollspy via IntersectionObserver — favorece a experiência
 * de "navegar por horas" (todo conteúdo permanece visível e indexável),
 * em vez de tabs que escondem seções.
 */
export function AssetStickyNav() {
  const [activeId, setActiveId] = useState<string>(assetSections[0].id);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const elements = assetSections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    observerRef.current = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] }
    );

    elements.forEach((el) => observerRef.current?.observe(el));
    return () => observerRef.current?.disconnect();
  }, []);

  const handleClick = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="sticky top-[65px] z-40 border-b border-border-subtle bg-background/90 backdrop-blur-xl">
      <Container>
        <nav className="flex gap-1 overflow-x-auto py-3 no-scrollbar">
          {assetSections.map((section) => (
            <button
              key={section.id}
              onClick={() => handleClick(section.id)}
              className={cn(
                "relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 whitespace-nowrap",
                activeId === section.id ? "text-background" : "text-muted hover:text-foreground"
              )}
            >
              {activeId === section.id && (
                <motion.span
                  layoutId="asset-sticky-nav-active"
                  className="absolute inset-0 rounded-full bg-gold"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10">{section.label}</span>
            </button>
          ))}
        </nav>
      </Container>
    </div>
  );
}
