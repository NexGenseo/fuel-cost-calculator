import type { Metadata } from "next";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { NoticeAndHowItWorks } from "@/components/sections/NoticeAndHowItWorks";
import { FuelCalculatorShell } from "@/components/calculator";
import { GuideSection } from "@/components/sections/GuideSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { Footer } from "@/components/sections/Footer";
import { SITE_CONFIG } from "@/lib/seo/site";

const PAGE_URL = `${SITE_CONFIG.url}/fuel-consumption-calculator`;
const PAGE_TITLE = `Fuel Consumption Calculator: L/100km, km/L, MPG & Range | ${SITE_CONFIG.name}`;
const PAGE_DESC =
  "Free fuel consumption calculator for L/100km, km/L, and MPG. Estimate trip costs, check full-tank range, and compare two vehicles in your browser.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: PAGE_TITLE,
    description: PAGE_DESC,
  },
};

export default function FuelConsumptionCalculatorPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${SITE_CONFIG.name} Fuel Consumption Calculator`,
    url: PAGE_URL,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--paper)] text-[var(--ink)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        <Hero />
        <NoticeAndHowItWorks />
        <FuelCalculatorShell />
        <GuideSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
