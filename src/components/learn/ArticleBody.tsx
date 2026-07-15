"use client";

import { motion } from "framer-motion";
import { Info, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ArticleIllustration } from "@/components/learn/ArticleIllustration";
import { ArticleInfographic } from "@/components/learn/ArticleInfographic";
import { ArticleVideoEmbed } from "@/components/learn/ArticleVideoEmbed";
import { cn } from "@/lib/utils";
import type { ArticleBlock } from "@/lib/types/article";

interface ArticleBodyProps {
  body: ArticleBlock[];
}

const calloutStyles: Record<"info" | "warning" | "success", { icon: typeof Info; classes: string }> = {
  info: { icon: Info, classes: "border-chart-blue/30 bg-chart-blue/10 text-chart-blue" },
  warning: { icon: AlertTriangle, classes: "border-gold/30 bg-gold-soft text-gold" },
  success: { icon: CheckCircle2, classes: "border-success/30 bg-success/10 text-success" },
};

/**
 * Renderiza o corpo do artigo (`ArticleBlock[]`), mapeando cada tipo de
 * bloco para seu tratamento visual editorial — cada bloco entra com
 * reveal-on-scroll, reforçando a leitura contínua e envolvente.
 */
export function ArticleBody({ body }: ArticleBodyProps) {
  return (
    <article className="section-y border-t border-border-subtle">
      <Container className="max-w-3xl">
        <div className="flex flex-col gap-8">
          {body.map((block, index) => (
            <Reveal key={index}>
              <BlockRenderer block={block} />
            </Reveal>
          ))}
        </div>
      </Container>
    </article>
  );
}

function Reveal({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function BlockRenderer({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "heading":
      return (
        <h2 id={block.id} className="scroll-mt-24 font-display text-h3 font-semibold text-foreground">
          {block.text}
        </h2>
      );

    case "paragraph":
      return <p className="text-base leading-relaxed text-muted">{block.text}</p>;

    case "quote":
      return (
        <blockquote className="border-l-2 border-gold pl-6 font-display text-xl font-medium leading-snug text-foreground">
          “{block.text}”
          {block.author && <footer className="mt-3 text-sm font-normal text-muted-2">{block.author}</footer>}
        </blockquote>
      );

    case "list":
      return block.ordered ? (
        <ol className="flex flex-col gap-3 pl-1 text-base leading-relaxed text-muted">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="font-display font-semibold text-gold">{i + 1}.</span>
              {item}
            </li>
          ))}
        </ol>
      ) : (
        <ul className="flex flex-col gap-3 text-base leading-relaxed text-muted">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              {item}
            </li>
          ))}
        </ul>
      );

    case "callout": {
      const { icon: Icon, classes } = calloutStyles[block.tone];
      return (
        <div className={cn("flex gap-3 rounded-2xl border p-5 text-sm leading-relaxed", classes)}>
          <Icon size={18} className="mt-0.5 shrink-0" />
          <p className="text-foreground/90">{block.text}</p>
        </div>
      );
    }

    case "image":
      return (
        <figure>
          <ArticleIllustration variant={block.variant} className="aspect-[16/9] w-full" />
          {block.caption && (
            <figcaption className="mt-3 text-center text-sm text-muted-2">{block.caption}</figcaption>
          )}
        </figure>
      );

    case "infographic":
      return <ArticleInfographic data={block.data} />;

    case "video":
      return <ArticleVideoEmbed title={block.title} description={block.description} />;

    default:
      return null;
  }
}
