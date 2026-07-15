import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/shared/PlaceholderPage";

export const metadata: Metadata = { title: "Sobre" };

export default function SobrePage() {
  return (
    <PlaceholderPage
      title="Sobre o Áureo Invest"
      description="A história e a missão por trás da plataforma — em breve."
    />
  );
}
