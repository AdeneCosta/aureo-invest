import type { Metadata } from "next";
import { ToolsHub } from "@/components/tools/ToolsHub";

export const metadata: Metadata = {
  title: "Ferramentas",
  description: "Calculadoras e simuladores interativos para planejar seus investimentos.",
};

export default function FerramentasPage() {
  return <ToolsHub />;
}
