"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/**
 * Barra fina de progresso de leitura fixa no topo do artigo — anima
 * suavemente conforme o scroll da página, dando a sensação de "quanto
 * falta" sem fragmentar a leitura em abas/seções.
 */
export function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function handleScroll() {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = scrollable > 0 ? window.scrollY / scrollable : 0;
      setProgress(Math.min(1, Math.max(0, scrolled)));
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed left-0 top-0 z-50 h-1 w-full bg-white/5">
      <motion.div
        className="h-full bg-gold"
        style={{ scaleX: progress, transformOrigin: "left" }}
        transition={{ duration: 0.1 }}
      />
    </div>
  );
}
