import type { KeyEvent } from "@/lib/types/asset-detail";

interface AssetEventsProps {
  events: KeyEvent[];
}

/**
 * Timeline vertical de eventos importantes — linha dourada com marcadores,
 * dando contexto histórico ao ativo de forma visual, não em tabela.
 */
export function AssetEvents({ events }: AssetEventsProps) {
  return (
    <div className="relative flex flex-col gap-10 border-l border-border-subtle pl-8">
      {events.map((event) => (
        <div key={event.title} className="relative">
          <span className="absolute -left-[41px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-background bg-gold" />
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold">
            {event.date}
          </p>
          <h3 className="mt-2 font-display text-lg font-semibold text-foreground">
            {event.title}
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{event.description}</p>
        </div>
      ))}
    </div>
  );
}
