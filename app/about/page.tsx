import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageLayout, LegalSection } from "@/components/sections/LegalPageLayout";
import { SITE_CONFIG, getCanonicalUrl } from "@/lib/seo/site";

const PAGE_PATH = "/about";
const PAGE_TITLE = `About | ${SITE_CONFIG.siteName}`;
const PAGE_DESC =
  "What Fuel Cost Calculator is, who runs it, and how its browser-based fuel calculators work.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  alternates: { canonical: getCanonicalUrl(PAGE_PATH) },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: getCanonicalUrl(PAGE_PATH),
    siteName: SITE_CONFIG.siteName,
    type: "website",
  },
};

export default function AboutPage() {
  const sections: ReadonlyArray<LegalSection> = [
    {
      id: "what-this-is",
      title: "What this site is",
      content: (
        <p>
          {SITE_CONFIG.siteName} is a set of free, browser-based utilities for drivers. It helps
          you estimate what a trip will cost, how far a gas budget will stretch, what a tank
          fill-up will cost, and how your vehicle&apos;s fuel consumption compares across MPG,
          L/100km, and km/L.
        </p>
      ),
    },
    {
      id: "who-it-is-for",
      title: "Who it is for and why it exists",
      content: (
        <p>
          I built this site for everyday drivers, commuters, road-trip planners, and car shoppers
          who want a fast, plain-English answer without sign-ups, popups, or clutter.
        </p>
      ),
    },
    {
      id: "how-it-works",
      title: "How the calculators work",
      content: (
        <p>
          Every calculation runs directly inside your browser using standard distance, volume, and
          fuel-economy conversion constants. Your browser language is checked locally to pick
          sensible starting units and currency, and you can switch units or share a calculation via
          the URL hash at any time without sending numbers to a server.
        </p>
      ),
    },
    {
      id: "how-it-stays-free",
      title: "Who runs it and how it stays free",
      content: (
        <>
          <p>
            The site is run by Jeffery, an individual operator. Because all calculations execute on
            your device with no user accounts or database servers to maintain, the tools remain
            free to use.
          </p>
          <p>
            Try the{" "}
            <Link href="/" className="font-semibold text-[var(--accent)] underline">
              Fuel Cost Calculator
            </Link>{" "}
            or the{" "}
            <Link
              href="/fuel-consumption-calculator"
              className="font-semibold text-[var(--accent)] underline"
            >
              Fuel Consumption Calculator
            </Link>
            .
          </p>
        </>
      ),
    },
  ];

  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: PAGE_TITLE,
    url: getCanonicalUrl(PAGE_PATH),
    mainEntity: {
      "@type": "Person",
      name: SITE_CONFIG.operator,
      url: getCanonicalUrl("/"),
    },
  };

  return (
    <LegalPageLayout
      title="About"
      path={PAGE_PATH}
      shortVersion="Fuel Cost Calculator is a free, browser-based fuel math tool run by Jeffery. All calculations run on your device with no accounts and no stored inputs."
      sections={sections}
      extraJsonLd={aboutJsonLd}
    />
  );
}
