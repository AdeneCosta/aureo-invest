import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/shared/PlaceholderPage";

export const metadata: Metadata = { title: "Mercados" };

export default function MercadosPage() {
  return (
    <PlaceholderPage
      title="Mercados"
      description="Acompanhe índices, moedas, commodities e indicadores econômicos em um só painel."
    />
  );
}
