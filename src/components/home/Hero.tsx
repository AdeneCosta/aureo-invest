"use client";

import { motion } from "framer-motion";
import { HeroBackground } from "@/components/home/HeroBackground";
import { SmartSearch } from "@/components/home/SmartSearch";
import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-background">
      <HeroBackground />

      <Container className="relative z-10 flex flex-col items-center pt-24 text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="rounded-full border border-border-subtle-strong bg-surface/60 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold"
        >
          Investimentos · Economia · Mercado Financeiro
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-8 max-w-4xl font-display text-display-lg font-semibold leading-tight tracking-tight text-foreground md:text-display-lg"
          style={{ fontSize: "clamp(2.75rem, 6vw, 5.5rem)" }}
        >
          Entenda o mercado.
          <br />
          <span className="text-gradient-gold">Invista com clareza.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
        >
          Ações, FIIs, criptomoedas, renda fixa e economia — explicados com
          precisão e visual à altura das suas decisões.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-12 w-full"
        >
          <SmartSearch />
        </motion.div>
      </Container>
    </section>
  );
}
