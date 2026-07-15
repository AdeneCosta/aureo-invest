"use client";

import { motion } from "framer-motion";

/**
 * Fundo sofisticado do Hero: grid sutil + linhas de "gráfico" animadas em
 * SVG (placeholder visual). Discreto, sem competir com o conteúdo central.
 */
export function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="absolute left-1/2 top-1/3 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[120px]" />
      <div className="absolute right-0 bottom-0 h-[320px] w-[320px] rounded-full bg-chart-blue/10 blur-[110px]" />

      <svg
        className="absolute bottom-0 left-0 h-1/2 w-full opacity-40"
        viewBox="0 0 1200 300"
        preserveAspectRatio="none"
        fill="none"
      >
        <motion.path
          d="M0 220 C 100 180, 180 240, 260 190 S 420 120, 500 160 S 640 220, 720 150 S 880 60, 960 110 S 1120 180, 1200 130"
          stroke="#D4AF37"
          strokeWidth="1.5"
          strokeOpacity={0.5}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.4, ease: "easeInOut" }}
        />
        <motion.path
          d="M0 260 C 120 240, 200 270, 300 230 S 460 190, 560 220 S 700 260, 800 210 S 960 150, 1080 190 S 1180 230, 1200 210"
          stroke="#5B8DEF"
          strokeWidth="1.5"
          strokeOpacity={0.35}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.8, delay: 0.3, ease: "easeInOut" }}
        />
      </svg>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
    </div>
  );
}
