import { Hero } from "@/components/home/Hero";
import { TradingViewTicker } from "@/components/charts/TradingViewTicker";
import { MarketPanel } from "@/components/home/MarketPanel";
import { ExploreEditorial } from "@/components/home/ExploreEditorial";

export default function Home() {
  return (
    <>
      <Hero />
      <TradingViewTicker />
      <MarketPanel />
      <ExploreEditorial />
    </>
  );
}
