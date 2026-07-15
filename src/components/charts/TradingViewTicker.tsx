"use client";

import { useEffect, useRef } from "react";

/**
 * Ticker tape discreto da TradingView. Usa o script oficial de widgets
 * embutido via <script> — não requer pacote npm. Renderiza apenas no
 * client (o script manipula o DOM diretamente).
 */
export function TradingViewTicker() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = "";

    const widgetContainer = document.createElement("div");
    widgetContainer.className = "tradingview-widget-container__widget";
    container.appendChild(widgetContainer);

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embed/embed-widget-ticker-tape.js";
    script.async = true;
    script.type = "text/javascript";
    script.innerHTML = JSON.stringify({
      symbols: [
        { proName: "FOREXCOM:SPXUSD", title: "S&P 500" },
        { proName: "FOREXCOM:NSXUSD", title: "Nasdaq" },
        { proName: "BMFBOVESPA:IBOV", title: "Ibovespa" },
        { proName: "BITSTAMP:BTCUSD", title: "Bitcoin" },
        { proName: "BITSTAMP:ETHUSD", title: "Ethereum" },
        { proName: "FX_IDC:USDBRL", title: "USD/BRL" },
        { proName: "TVC:GOLD", title: "Ouro" },
      ],
      colorTheme: "dark",
      isTransparent: true,
      displayMode: "compact",
      locale: "br",
    });

    container.appendChild(script);
  }, []);

  return (
    <div className="tradingview-widget-container border-y border-border-subtle bg-surface/60 py-2" ref={containerRef} />
  );
}
