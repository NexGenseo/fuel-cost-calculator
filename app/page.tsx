import type { Metadata } from "next";
import { Header } from "@/components/sections/Header";
import { FuelCostHero } from "@/components/sections/FuelCostHero";
import { FuelCostCalculatorShell } from "@/components/calculator";
import { FuelCostGuideSection } from "@/components/sections/FuelCostGuideSection";
import { FUEL_COST_FAQ_ITEMS, FuelCostFaqSection } from "@/components/sections/FuelCostFaqSection";
import { OldHashRedirect } from "@/components/sections/OldHashRedirect";
import { Footer } from "@/components/sections/Footer";
import { ALLOW_INDEXING, SITE_CONFIG, getCanonicalUrl } from "@/lib/seo/site";

const PAGE_URL = getCanonicalUrl("/");
const PAGE_TITLE = "Fuel Cost Calculator 2026: Free Trip & Cost Per Mile";
const PAGE_DESC =
  "Enter distance, fuel economy and fuel price to get trip gas cost, gallons needed and cost per mile. Miles or km, any currency. Free, nothing saved.";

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
        alt: "Fuel Cost Calculator",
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

export default function HomePage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FUEL_COST_FAQ_ITEMS.map((item) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <OldHashRedirect />
      <Header />
      <main>
        <FuelCostHero />
        <FuelCostCalculatorShell />
        <FuelCostGuideSection />
        <FuelCostFaqSection />
      </main>
      <Footer />
    </div>
  );
}
