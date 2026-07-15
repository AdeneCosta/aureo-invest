"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

interface AssetSectionProps {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
  bordered?: boolean;
}

/**
 * Wrapper editorial reutilizável para cada seção de conteúdo de uma página
 * de ativo (Resumo, Como funciona, História, Como investir...). Cada seção
 * "revela" ao entrar na viewport (fade + translateY), reforçando a sensação
 * de storytelling contínuo em vez de uma tabela crua de dados.
 */
export function AssetSection({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
  bordered = true,
}: AssetSectionProps) {
  return (
    <section
      id={id}
      className={cn("section-y scroll-mt-24", bordered && "border-t border-border-subtle", className)}
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="max-w-2xl">
            {eyebrow && (
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                {eyebrow}
              </span>
            )}
            <h2 className="mt-3 font-display text-h2 font-semibold text-foreground">{title}</h2>
            {description && (
              <p className="mt-4 text-base leading-relaxed text-muted">{description}</p>
            )}
          </div>

          <div className="mt-10">{children}</div>
        </motion.div>
      </Container>
    </section>
  );
}
