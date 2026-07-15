import type { Metadata } from "next";
import { PlaceholderDetailPage } from "@/components/shared/PlaceholderDetailPage";
import { AssetDetailPage } from "@/components/asset/AssetDetailPage";
import { getAssetDetail } from "@/lib/data/asset-details";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const asset = getAssetDetail("renda-fixa", slug);
  if (asset) {
    return { title: `${asset.symbol} — ${asset.name}`, description: asset.tagline };
  }
  return { title: slug };
}

export default async function RendaFixaDetailPage({ params }: Props) {
  const { slug } = await params;
  const asset = getAssetDetail("renda-fixa", slug);

  if (asset) {
    return <AssetDetailPage asset={asset} />;
  }

  return (
    <PlaceholderDetailPage
      title={slug}
      description="Página individual do título de renda fixa — em construção."
      discoveryEyebrow="Continue explorando"
      discoveryTitle="Outros temas que fazem sentido para você"
      discoveryDescription="Enquanto o conteúdo completo deste título é preparado, explore outras histórias do mercado."
      excludeDiscoveryId="renda-fixa-risco"
    />
  );
}
