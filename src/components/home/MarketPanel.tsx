import { getMarketData } from "@/lib/data/markets";
import { MarketCard } from "@/components/home/MarketCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";

/**
 * Server Component: busca os dados de mercado (mock por agora via
 * getMarketData). Ao integrar uma API real, apenas o corpo de
 * getMarketData() precisa mudar — este componente permanece igual.
 */
export async function MarketPanel() {
  const assets = await getMarketData();

  return (
    <section className="section-y border-t border-border-subtle bg-background">
      <Container>
        <SectionHeading
          eyebrow="Painel de Mercado"
          title="O mercado, em tempo real"
          description="Índices, criptomoedas, commodities, moedas e indicadores — tudo o que move o seu dinheiro, num só lugar."
        />

        <div className="mt-10 -mx-6 flex gap-4 overflow-x-auto px-6 pb-2 no-scrollbar md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 lg:grid-cols-4 xl:grid-cols-5">
          {assets.map((asset) => (
            <MarketCard key={asset.id} asset={asset} />
          ))}
        </div>
      </Container>
    </section>
  );
}
