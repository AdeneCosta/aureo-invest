import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const siteUrl = "https://aureoinvest.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Áureo Invest — Investimentos, Economia e Mercado Financeiro",
    template: "%s | Áureo Invest",
  },
  description:
    "Áureo Invest é a plataforma premium para entender investimentos, economia e mercado financeiro: ações, FIIs, ETFs, criptomoedas, renda fixa e muito mais.",
  keywords: [
    "investimentos",
    "economia",
    "mercado financeiro",
    "ações",
    "FIIs",
    "ETFs",
    "criptomoedas",
    "renda fixa",
    "Ibovespa",
    "Bitcoin",
  ],
  openGraph: {
    title: "Áureo Invest — Investimentos, Economia e Mercado Financeiro",
    description:
      "Entenda o mercado. Invista com clareza. Ações, FIIs, criptomoedas, renda fixa e economia explicados com precisão.",
    url: siteUrl,
    siteName: "Áureo Invest",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Áureo Invest — Investimentos, Economia e Mercado Financeiro",
    description:
      "Entenda o mercado. Invista com clareza. Ações, FIIs, criptomoedas, renda fixa e economia explicados com precisão.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${manrope.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
