import Link from "next/link";
import type { Metadata } from "next";
import { LegalPageLayout, LegalSection } from "@/components/sections/LegalPageLayout";
import { ContactEmail } from "@/components/sections/ContactEmail";
import { SITE_CONFIG, getCanonicalUrl } from "@/lib/seo/site";

const PAGE_PATH = "/contact";
const PAGE_TITLE = `Contact | ${SITE_CONFIG.siteName}`;
const PAGE_DESC =
  "How to contact Jeffery, the operator of Fuel Cost Calculator, for feedback, bug reports, or privacy requests.";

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

export default function ContactPage() {
  const sections: ReadonlyArray<LegalSection> = [
    {
      id: "email-contact",
      title: "How to reach me",
      content: (
        <>
          <p>
            This site is operated by the site operator (Jeffery). There is no contact form, and I
            only accept inquiries by email.
          </p>
          <p>
            Email: <ContactEmail />
          </p>
        </>
      ),
    },
    {
      id: "what-to-write-about",
      title: "What to write about",
      content: (
        <ul className="list-disc space-y-1.5 ps-5">
          <li>
            Corrections to formulas, conversion tables, or explanatory notes (see our{" "}
            <Link href="/editorial-policy" className="font-semibold text-[var(--accent)] underline">
              Editorial Policy
            </Link>
            ).
          </li>
          <li>Bug reports, display issues on specific phones, or accessibility feedback.</li>
          <li>General suggestions for new fuel calculators or unit options.</li>
          <li>
            Privacy questions or data requests (see our{" "}
            <Link href="/privacy-policy" className="font-semibold text-[var(--accent)] underline">
              Privacy Policy
            </Link>
            ).
          </li>
        </ul>
      ),
    },
  ];

  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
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
      title="Contact"
      path={PAGE_PATH}
      shortVersion="Reach the site operator (Jeffery) by email for corrections, feedback, bug reports, or privacy requests. There is no contact form."
      sections={sections}
      extraJsonLd={contactJsonLd}
    />
  );
}
