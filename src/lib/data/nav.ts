import type { NavItem } from "@/lib/types/nav";

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Mercados", href: "/mercados" },
  {
    label: "Investimentos",
    href: "/investimentos",
    items: [
      { label: "Ações", href: "/investimentos/acoes", description: "Empresas listadas na bolsa brasileira e internacional" },
      { label: "FIIs", href: "/investimentos/fiis", description: "Fundos de investimento imobiliário" },
      { label: "ETFs", href: "/investimentos/etfs", description: "Fundos de índice para diversificar com um clique" },
      { label: "Renda Fixa", href: "/investimentos/renda-fixa", description: "Tesouro Direto, CDB, LCI, LCA e mais" },
    ],
  },
  { label: "Criptomoedas", href: "/criptomoedas" },
  { label: "Economia", href: "/economia" },
  { label: "Aprenda", href: "/aprenda" },
  { label: "Notícias", href: "/noticias" },
  { label: "Ferramentas", href: "/ferramentas" },
  { label: "Glossário", href: "/glossario" },
  { label: "Sobre", href: "/sobre" },
];
