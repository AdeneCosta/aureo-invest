import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/shared/PlaceholderPage";
import { GlossaryTermPage } from "@/components/glossary/GlossaryTermPage";
import { getGlossaryTermBySlug } from "@/lib/data/glossary";

type Props = {
  params: Promise<{ termo: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { termo } = await params;
  const term = getGlossaryTermBySlug(termo);
  if (term) {
    return { title: term.term, description: term.shortDefinition };
  }
  return { title: termo.replace(/-/g, " ") };
}

export default async function GlossarioTermoPage({ params }: Props) {
  const { termo } = await params;
  const term = getGlossaryTermBySlug(termo);

  if (term) {
    return <GlossaryTermPage term={term} />;
  }

  return (
    <PlaceholderPage
      title={termo.replace(/-/g, " ")}
      description="Definição deste termo em construção."
    />
  );
}
