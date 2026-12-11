import type { Metadata } from "next";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { FuelCalculatorShell } from "@/components/calculator";
import { GuideSection } from "@/components/sections/GuideSection";
import { CONSUMPTION_FAQ_ITEMS, FaqSection } from "@/components/sections/FaqSection";
import { Footer } from "@/components/sections/Footer";
import { ALLOW_INDEXING, SITE_CONFIG, getCanonicalUrl } from "@/lib/seo/site";

const PAGE_URL = getCanonicalUrl("/fuel-consumption-calculator");
const PAGE_TITLE = "Fuel Consumption Calculator 2026: Free L/100km, km/L, MPG";
const PAGE_DESC =
  "Enter distance and fuel used to get your real L/100km, km/L and MPG. See if your car’s fuel consumption is good or high. Free, nothing saved.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  robots: {
    index: ALLOW_INDEXING,
    follow: ALLOW_INDEXING,
  },
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: PAGE_URL,
    siteName: SITE_CONFIG.siteName,
    type: "website",
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: "Fuel Consumption Calculator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESC,
    images: [SITE_CONFIG.ogImage],
  },
};

export default function FuelConsumptionCalculatorPage() {
  const webAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Fuel Consumption Calculator",
    url: PAGE_URL,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: CONSUMPTION_FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answerText,
      },
    })),
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--paper)] text-[var(--ink)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header />
      <main>
        <Hero />
        <FuelCalculatorShell />
        <GuideSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
