import Link from "next/link";
import { Container } from "@/components/ui/Container";

const footerColumns = [
  {
    title: "Investimentos",
    links: [
      { label: "Ações", href: "/investimentos/acoes" },
      { label: "FIIs", href: "/investimentos/fiis" },
      { label: "ETFs", href: "/investimentos/etfs" },
      { label: "Renda Fixa", href: "/investimentos/renda-fixa" },
      { label: "Criptomoedas", href: "/criptomoedas" },
    ],
  },
  {
    title: "Conteúdo",
    links: [
      { label: "Economia", href: "/economia" },
      { label: "Aprenda", href: "/aprenda" },
      { label: "Notícias", href: "/noticias" },
      { label: "Glossário", href: "/glossario" },
    ],
  },
  {
    title: "Plataforma",
    links: [
      { label: "Mercados", href: "/mercados" },
      { label: "Ferramentas", href: "/ferramentas" },
      { label: "Sobre", href: "/sobre" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-surface">
      <Container className="section-y grid gap-12 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div>
          <span className="font-display text-lg font-semibold">
            Áureo <span className="text-gold">Invest</span>
          </span>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            Investimentos, economia e mercado financeiro explicados com
            clareza — para quem quer entender antes de decidir.
          </p>
        </div>

        {footerColumns.map((column) => (
          <div key={column.title}>
            <h3 className="text-sm font-semibold text-foreground">{column.title}</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted transition-colors hover:text-gold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>

      <Container className="flex flex-col gap-4 border-t border-border-subtle py-6 text-xs text-muted-2 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Áureo Invest. Todos os direitos reservados.</p>
        <p className="max-w-xl">
          Conteúdo educativo, sem caráter de recomendação de investimento. Cotações e
          indicadores exibidos nesta fase são ilustrativos.
        </p>
      </Container>
    </footer>
  );
}
