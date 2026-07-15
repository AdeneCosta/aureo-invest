import { Play } from "lucide-react";

interface ArticleVideoEmbedProps {
  title: string;
  description?: string;
}

/**
 * Placeholder visual elegante de vídeo incorporado — thumbnail com
 * gradiente dourado/azul e botão de play, indicando que o conteúdo em
 * vídeo chegará em uma próxima fase, sem quebrar o storytelling do artigo.
 */
export function ArticleVideoEmbed({ title, description }: ArticleVideoEmbedProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border-subtle bg-surface">
      <div className="relative flex aspect-video items-center justify-center bg-gradient-to-br from-gold/15 via-surface to-chart-blue/15">
        <button
          type="button"
          className="flex h-16 w-16 items-center justify-center rounded-full bg-gold text-background shadow-lg transition-transform duration-300 hover:scale-105"
          aria-label="Reproduzir vídeo"
        >
          <Play size={22} fill="currentColor" />
        </button>
        <span className="absolute bottom-4 right-4 rounded-full bg-background/70 px-3 py-1 text-xs font-medium text-muted-2">
          Vídeo em breve
        </span>
      </div>
      <div className="p-5">
        <h4 className="font-display text-base font-semibold text-foreground">{title}</h4>
        {description && <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>}
      </div>
    </div>
  );
}
