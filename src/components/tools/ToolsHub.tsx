import { Container } from "@/components/ui/Container";
import { ToolCard } from "@/components/tools/ToolCard";
import { toolCategories, getToolsByCategory } from "@/lib/data/tools";

/**
 * Hub /ferramentas: cada calculadora vive em sua própria rota
 * (`/ferramentas/[slug]`), indexável e com deep-link direto — este hub
 * organiza os cards por categoria (crescimento, renda, conversores).
 */
export function ToolsHub() {
  return (
    <section className="section-y pt-32 md:pt-40">
      <Container>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          Ferramentas
        </span>
        <h1 className="mt-4 max-w-2xl font-display text-h1 font-semibold leading-tight text-foreground">
          Simule, calcule e planeje seus próximos passos
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
          Calculadoras interativas para transformar conceitos de investimento em números
          concretos — resultado atualizado em tempo real, conforme você digita.
        </p>

        <div className="mt-14 flex flex-col gap-12">
          {toolCategories.map((category) => {
            const tools = getToolsByCategory(category.slug);
            if (tools.length === 0) return null;
            return (
              <div key={category.slug}>
                <h2 className="font-display text-h3 font-semibold text-foreground">
                  {category.label}
                </h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {tools.map((tool) => (
                    <ToolCard key={tool.slug} tool={tool} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
