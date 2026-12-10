import type { Metadata } from "next";
import { Header } from "@/components/sections/Header";
import { FuelCostHero } from "@/components/sections/FuelCostHero";
import { NoticeAndHowItWorks } from "@/components/sections/NoticeAndHowItWorks";
import { FuelCostCalculatorShell } from "@/components/calculator";
import { FuelCostGuideSection } from "@/components/sections/FuelCostGuideSection";
import {
  FUEL_COST_FAQ_ITEMS,
  FuelCostFaqSection,
} from "@/components/sections/FuelCostFaqSection";
import { OldHashRedirect } from "@/components/sections/OldHashRedirect";
import { Footer } from "@/components/sections/Footer";
import { SITE_CONFIG } from "@/lib/seo/site";

const PAGE_URL = `${SITE_CONFIG.url}/`;
const PAGE_TITLE = "Fuel Cost Calculator 2026: Free Trip & Cost Per Mile";
const PAGE_DESC =
  "Enter distance, fuel economy and fuel price to get trip gas cost, gallons needed and cost per mile. Miles or km, any currency. Free, nothing saved.";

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

export default function HomePage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: `${SITE_CONFIG.name} Fuel Cost Calculator`,
      url: PAGE_URL,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    {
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
    },
  ];

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--paper)] text-[var(--ink)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <OldHashRedirect />
      <Header />
      <main>
        <FuelCostHero />
        <NoticeAndHowItWorks howItWorksText="Pick Drive Cost, Gas Budget, or Fill-Up Cost below. Adjust units inside each field and enter your own numbers or vehicle preset." />
        <FuelCostCalculatorShell />
        <FuelCostGuideSection />
        <FuelCostFaqSection />
      </main>
      <Footer />
    </div>
  );
}
