import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/shared/PlaceholderPage";

export const metadata: Metadata = { title: "Economia" };

export default function EconomiaPage() {
  return (
    <PlaceholderPage
      title="Economia"
      description="Indicadores, política monetária e os movimentos que afetam o seu bolso."
    />
  );
}
