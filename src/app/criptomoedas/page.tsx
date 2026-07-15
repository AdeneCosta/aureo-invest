import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/shared/PlaceholderPage";

export const metadata: Metadata = { title: "Criptomoedas" };

export default function CriptomoedasPage() {
  return (
    <PlaceholderPage
      title="Criptomoedas"
      description="Bitcoin, Ethereum e o universo cripto explicados de forma clara e sem hype."
    />
  );
}
