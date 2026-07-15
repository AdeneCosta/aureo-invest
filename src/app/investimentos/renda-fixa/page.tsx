import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/shared/PlaceholderPage";

export const metadata: Metadata = { title: "Renda Fixa" };

export default function RendaFixaPage() {
  return (
    <PlaceholderPage
      title="Renda Fixa"
      description="Tesouro Direto, CDB, LCI, LCA e mais — segurança e previsibilidade para sua carteira."
    />
  );
}
