"use client";

import { useMemo, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Filler,
  Tooltip,
  type ChartOptions,
} from "chart.js";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { cn, formatNumber } from "@/lib/utils";
import type { AssetDetail, ChartPeriod } from "@/lib/types/asset-detail";

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Filler, Tooltip);

const periods: ChartPeriod[] = ["1D", "1M", "1A", "MAX"];

interface AssetPriceChartProps {
  asset: AssetDetail;
}

/**
 * Gráfico interativo Chart.js com seletor de período (1D/1M/1A/Máx),
 * consistente com a paleta dourada/dark do design system — funciona para
 * qualquer categoria de ativo, inclusive renda fixa, que não tem símbolo
 * TradingView.
 */
export function AssetPriceChart({ asset }: AssetPriceChartProps) {
  const [period, setPeriod] = useState<ChartPeriod>("1D");
  const series = asset.priceHistory[period];
  const positive = asset.changePercent >= 0;
  const color = positive ? "#34d399" : "#f87171";

  const chartData = useMemo(
    () => ({
      labels: series.labels,
      datasets: [
        {
          data: series.values,
          borderColor: color,
          backgroundColor: (context: { chart: { ctx: CanvasRenderingContext2D } }) => {
            const gradient = context.chart.ctx.createLinearGradient(0, 0, 0, 280);
            gradient.addColorStop(0, `${color}33`);
            gradient.addColorStop(1, `${color}00`);
            return gradient;
          },
          borderWidth: 2,
          pointRadius: 0,
          pointHoverRadius: 5,
          pointHoverBackgroundColor: color,
          fill: true,
          tension: 0.35,
        },
      ],
    }),
    [series, color]
  );

  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 450, easing: "easeOutQuart" },
    interaction: { mode: "index", intersect: false },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#161616",
        borderColor: "rgba(255,255,255,0.08)",
        borderWidth: 1,
        titleColor: "#cfcfcf",
        bodyColor: "#ffffff",
        padding: 10,
        displayColors: false,
        callbacks: {
          label: (item) => formatNumber(item.parsed.y as number, { maximumFractionDigits: 2 }),
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#8a8a8a", maxTicksLimit: 6, font: { size: 11 } },
        border: { display: false },
      },
      y: {
        grid: { color: "rgba(255,255,255,0.06)" },
        ticks: { color: "#8a8a8a", font: { size: 11 } },
        border: { display: false },
      },
    },
  };

  return (
    <section id="grafico" className="section-y scroll-mt-24 border-t border-border-subtle">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Histórico
            </span>
            <h2 className="mt-3 font-display text-h2 font-semibold text-foreground">
              Evolução do preço
            </h2>
          </div>

          <div className="flex gap-1 overflow-x-auto rounded-full border border-border-subtle bg-surface p-1 no-scrollbar">
            {periods.map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200",
                  period === p ? "text-background" : "text-muted hover:text-foreground"
                )}
              >
                {period === p && (
                  <motion.span
                    layoutId="asset-chart-period"
                    className="absolute inset-0 rounded-full bg-gold"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{p === "MAX" ? "Máx" : p}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 h-64 md:h-80">
          <AnimatePresence mode="wait">
            <motion.div
              key={period}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="h-full"
            >
              <Line data={chartData} options={options} />
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
