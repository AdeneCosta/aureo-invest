import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/shared/PlaceholderPage";

export const metadata: Metadata = { title: "ETFs" };

export default function EtfsPage() {
  return (
    <PlaceholderPage
      title="ETFs"
      description="Diversifique globalmente com um único ativo. Conheça os principais ETFs do mercado."
    />
  );
}
