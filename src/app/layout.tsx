// Layout principal: estructura base, metadatos SEO y fuentes globales.

import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import BackgroundFX from "@/components/BackgroundFX";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/i18n/LanguageContext";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const title = "Nerova — Cámara de Estudio y Teleprompter IA sin Bots";
const description =
  "Convierte tu smartphone en una cámara profesional tipo DSLR y en un teleprompter IA pegado al lente que sigue tu voz en tiempo real. Privacidad local-first, BYOK y cero bots en tus llamadas.";

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: "/images/logo.png" },
  openGraph: { title, description, type: "website", locale: "es_ES", siteName: "Nerova" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${mono.variable}`}>
      <body className="relative min-h-screen bg-studioBlack text-studioInk font-sans antialiased overflow-x-hidden">
        <LanguageProvider>
          <BackgroundFX />
          <Header />
          <main className="relative z-10">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
