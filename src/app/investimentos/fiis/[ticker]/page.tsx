import type { Metadata } from "next";
import { PlaceholderDetailPage } from "@/components/shared/PlaceholderDetailPage";

type Props = {
  params: Promise<{ ticker: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ticker } = await params;
  return { title: ticker.toUpperCase() };
}

export default async function FiiPage({ params }: Props) {
  const { ticker } = await params;
  return (
    <PlaceholderDetailPage
      title={ticker.toUpperCase()}
      description="Página individual do fundo imobiliário — em construção."
      discoveryEyebrow="Continue explorando"
      discoveryTitle="Outros temas que fazem sentido para você"
      discoveryDescription="Enquanto o conteúdo completo deste fundo é preparado, explore outras histórias do mercado."
      excludeDiscoveryId="fiis-dividendos"
    />
  );
}
