import Link from "next/link";
import type { Metadata } from "next";
import { LegalPageLayout, LegalSection } from "@/components/sections/LegalPageLayout";
import { SITE_CONFIG, getCanonicalUrl } from "@/lib/seo/site";

const PAGE_PATH = "/disclaimer";
const PAGE_TITLE = `Disclaimer | ${SITE_CONFIG.siteName}`;
const PAGE_DESC =
  "Important limitations on fuel cost estimates, example prices, vehicle presets, and official ratings.";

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

export default function DisclaimerPage() {
  const sections: ReadonlyArray<LegalSection> = [
    {
      id: "estimates-only",
      title: "Estimates only, not professional advice",
      content: (
        <p>
          All figures produced by {SITE_CONFIG.siteName} are general estimates for informational
          planning. They are not financial, legal, tax, accounting, or mechanical advice.
        </p>
      ),
    },
    {
      id: "real-world-variation",
      title: "Why real-world fuel use varies",
      content: (
        <p>
          Actual fuel consumption and trip cost depend on driving style, speed, passenger and cargo
          load, weather, wind, terrain, traffic stops, tire pressure, vehicle condition, and fuel
          quality.
        </p>
      ),
    },
    {
      id: "example-prices",
      title: "No live fuel prices",
      content: (
        <p>
          This site does not publish or fetch live fuel prices. Any fuel price prefilled in a
          calculator or shown in a table is clearly labeled as an example price. Always enter your
          own local pump price for an accurate trip estimate.
        </p>
      ),
    },
    {
      id: "presets-and-ratings",
      title: "Vehicle presets and official ratings",
      content: (
        <p>
          Vehicle preset chips (Compact, Sedan, SUV, Pickup, Hybrid) represent typical starting
          ranges, not guarantees for any specific model. Official fuel economy ratings come from
          vehicle manufacturers or official agencies such as{" "}
          <a
            href="https://www.fueleconomy.gov/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[var(--accent)] underline"
          >
            fueleconomy.gov
          </a>{" "}
          in the United States.
        </p>
      ),
    },
    {
      id: "no-warranty",
      title: "No warranty or liability",
      content: (
        <p>
          While the formulas are tested for mathematical accuracy (see our{" "}
          <Link href="/methodology" className="font-semibold text-[var(--accent)] underline">
            Methodology
          </Link>
          ), the site operator (Jeffery) makes no warranty of completeness or suitability for any
          specific trip or budget and accepts no liability for decisions made from calculator
          outputs. Use of the site is also governed by our{" "}
          <Link href="/terms-of-use" className="font-semibold text-[var(--accent)] underline">
            Terms of Use
          </Link>
          .
        </p>
      ),
    },
    {
      id: "no-affiliation",
      title: "No affiliation",
      content: (
        <p>
          This site is independent and is not affiliated with, endorsed by, or sponsored by any
          vehicle manufacturer, fuel brand, government agency, or fuel-price service.
        </p>
      ),
    },
  ];

  return (
    <LegalPageLayout
      title="Disclaimer"
      path={PAGE_PATH}
      shortVersion="All results are estimates only. Prefilled prices are example prices, vehicle presets are typical ranges, and real-world fuel costs vary with driving conditions."
      sections={sections}
    />
  );
}
