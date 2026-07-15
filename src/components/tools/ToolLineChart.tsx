"use client";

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

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Filler, Tooltip);

interface ToolLineChartProps {
  labels: string[];
  series: { label: string; values: number[]; color: string }[];
  valueFormatter?: (value: number) => string;
}

/**
 * Gráfico de linha compartilhado por todas as calculadoras — renderiza a
 * evolução do resultado (patrimônio, aportes, renda) em tempo real
 * conforme os inputs do usuário mudam, reaproveitando o mesmo registro de
 * elementos Chart.js já usado pelo `ArticleInfographic`.
 */
export function ToolLineChart({ labels, series, valueFormatter }: ToolLineChartProps) {
  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 300, easing: "easeOutQuart" },
    plugins: {
      legend: {
        display: series.length > 1,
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
            const value = typeof item.parsed.y === "number" ? item.parsed.y : 0;
            const formatted = valueFormatter ? valueFormatter(value) : String(value);
            return `${item.dataset.label ?? ""}: ${formatted}`;
          },
        },
      },
    },
    scales: {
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
    },
  };

  return (
    <Line
      data={{
        labels,
        datasets: series.map((s) => ({
          label: s.label,
          data: s.values,
          borderColor: s.color,
          backgroundColor: `${s.color}22`,
          borderWidth: 2,
          fill: true,
          tension: 0.35,
          pointRadius: 0,
        })),
      }}
      options={options}
    />
  );
}
