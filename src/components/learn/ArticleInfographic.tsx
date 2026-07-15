"use client";

import { useMemo } from "react";
import { Bar, Line, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  LinearScale,
  CategoryScale,
  Filler,
  Tooltip,
  Legend,
  type ChartOptions,
} from "chart.js";
import type { InfographicData } from "@/lib/types/article";

ChartJS.register(
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  LinearScale,
  CategoryScale,
  Filler,
  Tooltip,
  Legend
);

const toneColor: Record<NonNullable<InfographicData["series"][number]["tone"]>, string> = {
  gold: "#d4af37",
  blue: "#5b8def",
  success: "#34d399",
  danger: "#f87171",
};

interface ArticleInfographicProps {
  data: InfographicData;
}

/**
 * Infográfico simples baseado em Chart.js, com três variantes
 * (comparativo em barras, evolução em linha, divisão em rosca) usadas
 * para ilustrar conceitos didaticamente dentro de um artigo, mantendo a
 * paleta dourada/azul do design system.
 */
export function ArticleInfographic({ data }: ArticleInfographicProps) {
  const chartContent = useMemo(() => {
    const baseOptions: ChartOptions<"bar" | "line" | "doughnut"> = {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 500, easing: "easeOutQuart" },
      plugins: {
        legend: {
          display: data.series.length > 1,
          position: "bottom",
          labels: { color: "#cfcfcf", font: { size: 11 } },
        },
        tooltip: {
          backgroundColor: "#161616",
          borderColor: "rgba(255,255,255,0.08)",
          borderWidth: 1,
          titleColor: "#cfcfcf",
          bodyColor: "#ffffff",
          padding: 10,
          callbacks: {
            label: (item) => {
              const value = item.parsed && "y" in item.parsed ? item.parsed.y : item.parsed;
              return `${item.dataset.label ?? ""}: ${value}${data.unit ?? ""}`;
            },
          },
        },
      },
    };

    if (data.kind === "donut-split") {
      const series = data.series[0];
      return (
        <Doughnut
          data={{
            labels: data.labels,
            datasets: [
              {
                data: series.values,
                backgroundColor: data.labels.map((_, i) =>
                  [toneColor.gold, toneColor.blue, toneColor.success, toneColor.danger][i % 4]
                ),
                borderWidth: 0,
              },
            ],
          }}
          options={baseOptions as ChartOptions<"doughnut">}
        />
      );
    }

    const datasets = data.series.map((s) => {
      const color = toneColor[s.tone ?? "gold"];
      return {
        label: s.label,
        data: s.values,
        backgroundColor: data.kind === "bar-compare" ? `${color}cc` : `${color}22`,
        borderColor: color,
        borderWidth: data.kind === "line-growth" ? 2 : 0,
        borderRadius: data.kind === "bar-compare" ? 8 : undefined,
        fill: data.kind === "line-growth",
        tension: 0.35,
        pointRadius: data.kind === "line-growth" ? 0 : undefined,
      };
    });

    const scaleOptions: ChartOptions<"bar" | "line">["scales"] = {
      x: {
        grid: { display: false },
        ticks: { color: "#8a8a8a", font: { size: 11 } },
        border: { display: false },
      },
      y: {
        grid: { color: "rgba(255,255,255,0.06)" },
        ticks: { color: "#8a8a8a", font: { size: 11 } },
        border: { display: false },
      },
    };

    const chartData = { labels: data.labels, datasets };

    if (data.kind === "line-growth") {
      return (
        <Line
          data={chartData}
          options={{ ...baseOptions, scales: scaleOptions } as ChartOptions<"line">}
        />
      );
    }

    return (
      <Bar data={chartData} options={{ ...baseOptions, scales: scaleOptions } as ChartOptions<"bar">} />
    );
  }, [data]);

  return (
    <div className="rounded-2xl border border-border-subtle bg-surface p-6">
      <h4 className="font-display text-base font-semibold text-foreground">{data.title}</h4>
      {data.description && (
        <p className="mt-2 text-sm leading-relaxed text-muted">{data.description}</p>
      )}
      <div className="mt-6 h-64">{chartContent}</div>
    </div>
  );
}
