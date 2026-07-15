import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/shared/PlaceholderPage";

export const metadata: Metadata = { title: "FIIs" };

export default function FiisPage() {
  return (
    <PlaceholderPage
      title="Fundos Imobiliários (FIIs)"
      description="Renda mensal, tipos de fundos e como escolher os melhores FIIs para sua carteira."
    />
  );
}
