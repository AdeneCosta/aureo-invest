import type { Metadata } from "next";
import { PlaceholderDetailPage } from "@/components/shared/PlaceholderDetailPage";
import { AssetDetailPage } from "@/components/asset/AssetDetailPage";
import { getAssetDetail, getAssetDetailWithLiveData } from "@/lib/data/asset-details";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const asset = getAssetDetail("cripto", slug);
  if (asset) {
    return { title: `${asset.symbol} — ${asset.name}`, description: asset.tagline };
  }
  return { title: slug };
}

export default async function CriptomoedaPage({ params }: Props) {
  const { slug } = await params;
  const asset = await getAssetDetailWithLiveData("cripto", slug);

  if (asset) {
    return <AssetDetailPage asset={asset} />;
  }

  return (
    <PlaceholderDetailPage
      title={slug}
      description="Página individual da criptomoeda — em construção."
      discoveryEyebrow="Continue explorando"
      discoveryTitle="Outros temas que fazem sentido para você"
      discoveryDescription="Enquanto o conteúdo completo desta criptomoeda é preparado, explore outras histórias do mercado."
      excludeDiscoveryId="bitcoin-motor"
    />
  );
}
