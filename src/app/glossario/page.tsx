import type { Metadata } from "next";
import { GlossaryIndex } from "@/components/glossary/GlossaryIndex";
import { glossaryTerms } from "@/lib/data/glossary";

export const metadata: Metadata = {
  title: "Glossário",
  description: "Os principais termos do mercado financeiro, explicados em linguagem simples, com exemplos práticos.",
};

export default function GlossarioPage() {
  return <GlossaryIndex terms={glossaryTerms} />;
}
