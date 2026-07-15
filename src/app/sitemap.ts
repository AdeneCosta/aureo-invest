import type { MetadataRoute } from "next";

const siteUrl = "https://aureoinvest.com.br";

const staticRoutes = [
  "",
  "/mercados",
  "/investimentos",
  "/investimentos/acoes",
  "/investimentos/fiis",
  "/investimentos/etfs",
  "/investimentos/renda-fixa",
  "/criptomoedas",
  "/economia",
  "/aprenda",
  "/noticias",
  "/ferramentas",
  "/glossario",
  "/sobre",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return staticRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.7,
  }));
}
