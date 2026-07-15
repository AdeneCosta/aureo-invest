import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { DiscoveryItem } from "@/lib/types/discovery";
import { cn } from "@/lib/utils";

interface RelatedContentGridProps {
  eyebrow?: string;
  title: string;
  description?: string;
  items: DiscoveryItem[];
  columns?: 2 | 3;
  className?: string;
}

/**
 * Componente CANÔNICO de descoberta/exploração da plataforma inteira.
 *
 * Requisito central de UX (não um detalhe): o Áureo Invest não deve ser
 * apenas um painel de dados frios — cada página deve incentivar o usuário a
 * continuar navegando, com storytelling e cross-links para temas
 * relacionados. Este componente é o mecanismo reutilizável que viabiliza
 * isso em toda a plataforma:
 *  - Home: seção editorial "Explore" (ExploreEditorial)
 *  - Páginas de ativo (ações/FIIs/ETFs/cripto): seção "Continue explorando"
 *  - Artigos de Aprenda/Notícias: seção "Você também pode gostar de"
 *  - Futuras páginas de categoria/glossário: mesma estrutura
 *
 * Quando o conteúdo real de cada página for implementado nas próximas
 * fases, ele deve manter: storytelling visual (imagens/ilustrações, blocos
 * editoriais — não só tabelas), micro-interações (hover, transições, reveal
 * on scroll) e múltiplos pontos de cross-link. Este componente recebe
 * apenas dados via props — nenhuma lógica de conteúdo fixa aqui.
 */
export function RelatedContentGrid({
  eyebrow,
  title,
  description,
  items,
  columns = 3,
  className,
}: RelatedContentGridProps) {
  return (
    <div className={className}>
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

      <div
        className={cn(
          "mt-10 grid gap-5",
          columns === 3 ? "md:grid-cols-3" : "md:grid-cols-2"
        )}
      >
        {items.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border-subtle bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40"
          >
            <div>
              {item.tag && (
                <span className="inline-flex rounded-full bg-gold-soft px-3 py-1 text-xs font-medium text-gold">
                  {item.tag}
                </span>
              )}
              <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-foreground">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
            </div>

            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-gold transition-transform duration-300 group-hover:translate-x-1">
              {item.ctaLabel ?? "Saiba mais"}
              <ArrowUpRight size={15} />
            </span>

            <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gold/5 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
          </Link>
        ))}
      </div>
    </div>
  );
}
