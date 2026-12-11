import Link from "next/link";
import type { Metadata } from "next";
import { LegalPageLayout, LegalSection } from "@/components/sections/LegalPageLayout";
import { ContactEmail } from "@/components/sections/ContactEmail";
import { SITE_CONFIG, getCanonicalUrl } from "@/lib/seo/site";

const PAGE_PATH = "/editorial-policy";
const PAGE_TITLE = `Editorial Policy | ${SITE_CONFIG.siteName}`;
const PAGE_DESC =
  "How guides and example tables on Fuel Cost Calculator are written, verified, attributed, and corrected.";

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

export default function EditorialPolicyPage() {
  const sections: ReadonlyArray<LegalSection> = [
    {
      id: "how-content-is-written",
      title: "How content is written",
      content: (
        <p>
          All guides, explanations, and FAQs on {SITE_CONFIG.siteName} are written in plain English
          to help drivers understand fuel math without jargon. Conversion tables and worked
          examples are generated directly from the same tested calculation functions used by the
          interactive tools.
        </p>
      ),
    },
    {
      id: "example-figures",
      title: "Example figures and prices",
      content: (
        <p>
          Unless explicitly stated otherwise, fuel prices, distances, and vehicle fuel economy
          numbers shown in examples are illustrative starting values. Prefilled fuel prices are
          always labeled as example prices and do not represent current pump prices in your area.
        </p>
      ),
    },
    {
      id: "sources-and-attribution",
      title: "Sources and attribution",
      content: (
        <p>
          Standard unit definitions follow international weights and measures. General fuel-saving
          and vehicle-efficiency guidance is attributed to official public resources such as{" "}
          <a
            href="https://www.fueleconomy.gov/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[var(--accent)] underline"
          >
            fueleconomy.gov
          </a>
          .
        </p>
      ),
    },
    {
      id: "corrections",
      title: "How corrections are handled",
      content: (
        <p>
          If you spot a math discrepancy, unclear wording, or broken table, please report it by
          email at <ContactEmail /> (or via our{" "}
          <Link href="/contact" className="font-semibold text-[var(--accent)] underline">
            Contact page
          </Link>
          ). Verified corrections are applied to our{" "}
          <Link href="/methodology" className="font-semibold text-[var(--accent)] underline">
            Methodology
          </Link>{" "}
          and reflected in the page&apos;s Last updated date.
        </p>
      ),
    },
  ];

  return (
    <LegalPageLayout
      title="Editorial Policy"
      path={PAGE_PATH}
      shortVersion="Content is written in plain English, tables are generated from our tested math library, example prices are clearly labeled, and errors can be reported by email."
      sections={sections}
    />
  );
}
