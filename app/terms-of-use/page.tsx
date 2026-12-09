import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageLayout, LegalSection } from "@/components/sections/LegalPageLayout";
import { ContactEmail } from "@/components/sections/ContactEmail";
import { SITE_CONFIG, getCanonicalUrl } from "@/lib/seo/site";

const PAGE_PATH = "/terms-of-use";
const PAGE_TITLE = `Terms of Use | ${SITE_CONFIG.siteName}`;
const PAGE_DESC =
  "Terms governing the use of Fuel Cost Calculator, permitted use, input responsibility, and liability limits.";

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

export default function TermsOfUsePage() {
  const sections: ReadonlyArray<LegalSection> = [
    {
      id: "acceptance",
      title: "Acceptance of these terms",
      content: (
        <p>
          By accessing or using {SITE_CONFIG.siteName}, you agree to these Terms of Use. If you do
          not agree with them, please do not use the site.
        </p>
      ),
    },
    {
      id: "the-service",
      title: "What the service provides",
      content: (
        <p>
          {SITE_CONFIG.siteName} is operated by the site operator (Jeffery) and provides free
          browser-based calculators to estimate trip fuel costs, gas budget distances, fill-up
          costs, and fuel consumption. Results are estimates only; see the{" "}
          <Link href="/disclaimer" className="font-semibold text-[var(--accent)] underline">
            Disclaimer
          </Link>{" "}
          for details.
        </p>
      ),
    },
    {
      id: "permitted-use",
      title: "Permitted use and restrictions",
      content: (
        <>
          <p>You may use the calculators for personal, educational, or everyday trip planning.</p>
          <p>
            You agree not to scrape, mirror, overload, or attempt to disrupt the site or the hosting
            provider that serves this site using automated scripts or abusive traffic.
          </p>
        </>
      ),
    },
    {
      id: "intellectual-property",
      title: "Intellectual property",
      content: (
        <p>
          The site code, written copy, layout, and original visual assets belong to the site
          operator (Jeffery). Standard mathematical formulas and unit conversion constants are
          common knowledge and are not claimed as proprietary.
        </p>
      ),
    },
    {
      id: "your-inputs",
      title: "Responsibility for your inputs",
      content: (
        <p>
          You are responsible for checking the distance, fuel economy, tank capacity, and fuel
          prices you enter. Prefilled values and prices are example figures only and may not match
          your vehicle or local pump prices.
        </p>
      ),
    },
    {
      id: "third-party-links",
      title: "Third-party links",
      content: (
        <p>
          Pages on this site may reference or link to external websites such as fueleconomy.gov for
          general guidance. I do not control those websites and am not responsible for their
          content or availability.
        </p>
      ),
    },
    {
      id: "availability-and-changes",
      title: "Availability and changes",
      content: (
        <p>
          I may update, modify, or discontinue any calculator, page, or feature at any time without
          prior notice.
        </p>
      ),
    },
    {
      id: "liability",
      title: "No warranties and limitation of liability",
      content: (
        <p>
          This site is provided &quot;as is&quot; and &quot;as available&quot; without warranties
          of any kind, express or implied. To the fullest extent permitted by law, the site operator
          (Jeffery) is not liable for any direct, indirect, or incidental loss arising from your use
          of the site or reliance on any estimate.
        </p>
      ),
    },
    {
      id: "governing-law",
      title: "Governing law",
      content: (
        <p>
          These terms are governed by the laws that apply where the site operator lives, without
          regard to conflict-of-law rules.
        </p>
      ),
    },
    {
      id: "contact",
      title: "Contact",
      content: (
        <p>
          Questions about these terms can be sent to <ContactEmail />.
        </p>
      ),
    },
  ];

  return (
    <LegalPageLayout
      title="Terms of Use"
      path={PAGE_PATH}
      shortVersion="Use these free calculators for personal estimates, do not scrape or abuse the site, check your own inputs and local fuel prices, and understand the site is provided as is with no warranties."
      sections={sections}
    />
  );
}
