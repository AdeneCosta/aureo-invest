import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/shared/PlaceholderPage";

export const metadata: Metadata = { title: "Investimentos" };

export default function InvestimentosPage() {
  return (
    <PlaceholderPage
      title="Investimentos"
      description="Ações, FIIs, ETFs e Renda Fixa — tudo o que você precisa para construir sua carteira."
    />
  );
}
