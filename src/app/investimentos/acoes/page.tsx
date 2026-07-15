import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/shared/PlaceholderPage";

export const metadata: Metadata = { title: "Ações" };

export default function AcoesPage() {
  return (
    <PlaceholderPage
      title="Ações"
      description="Empresas listadas na bolsa brasileira e internacional, com dados e análises."
    />
  );
}
