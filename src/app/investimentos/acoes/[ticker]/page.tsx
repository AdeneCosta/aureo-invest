import type { Metadata } from "next";
import { PlaceholderDetailPage } from "@/components/shared/PlaceholderDetailPage";
import { AssetDetailPage } from "@/components/asset/AssetDetailPage";
import { getAssetDetail, getAssetDetailWithLiveData } from "@/lib/data/asset-details";

type Props = {
  params: Promise<{ ticker: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ticker } = await params;
  const asset = getAssetDetail("acao", ticker);
  if (asset) {
    return { title: `${asset.symbol} — ${asset.name}`, description: asset.tagline };
  }
  return { title: ticker.toUpperCase() };
}

export default async function AcaoPage({ params }: Props) {
  const { ticker } = await params;
  const asset = await getAssetDetailWithLiveData("acao", ticker);

  if (asset) {
    return <AssetDetailPage asset={asset} />;
  }

  return (
    <PlaceholderDetailPage
      title={ticker.toUpperCase()}
      description="Página individual do ativo — cotação, gráfico, indicadores e histórico chegarão em uma próxima fase."
      discoveryEyebrow="Continue explorando"
      discoveryTitle="Outros temas que fazem sentido para você"
      discoveryDescription="Enquanto o conteúdo completo deste ativo é preparado, explore outras histórias do mercado."
      excludeDiscoveryId="acoes-dividendos"
    />
  );
}
