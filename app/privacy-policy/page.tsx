import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageLayout, LegalSection } from "@/components/sections/LegalPageLayout";
import { ContactEmail } from "@/components/sections/ContactEmail";
import { SITE_CONFIG, getCanonicalUrl } from "@/lib/seo/site";

const PAGE_PATH = "/privacy-policy";
const PAGE_TITLE = `Privacy Policy | ${SITE_CONFIG.siteName}`;
const PAGE_DESC =
  "How Fuel Cost Calculator handles browser inputs, URL hashes, local storage, and hosting logs.";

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

export default function PrivacyPolicyPage() {
  const sections: ReadonlyArray<LegalSection> = [
    {
      id: "who-runs-this-site",
      title: "Who runs this site",
      content: (
        <>
          <p>
            This site, {SITE_CONFIG.siteName}, is operated by the site operator (Jeffery), an
            individual.
          </p>
          <p>
            If you have privacy questions or requests, you can reach me by email:{" "}
            <ContactEmail />.
          </p>
        </>
      ),
    },
    {
      id: "what-is-processed",
      title: "What data is processed",
      content: (
        <>
          <p>
            All fuel cost and fuel consumption calculations run locally in your web browser. The
            numbers you type into the calculators are not sent to me, and there are no user
            accounts, contact forms, newsletters, or databases on this site.
          </p>
          <p>
            When you use the Copy link button, your calculator inputs are placed in the URL hash
            (the part after the # symbol). Standard web browsers do not send URL fragments to web
            servers when requesting a page.
          </p>
          <p>
            Your browser&apos;s language setting is read locally on your device to prefill default
            units and currency. That setting never leaves your device.
          </p>
          <p>
            Like most websites, the hosting provider that serves this site may automatically log
            standard technical request data when you visit, such as your IP address, browser type,
            referring page, date and time, and the pages requested.
          </p>
        </>
      ),
    },
    {
      id: "why-it-is-processed",
      title: "Why technical data is processed",
      content: (
        <p>
          Local browser processing exists solely to compute your fuel estimates and remember your
          display preferences. Technical logs collected by the hosting provider are used to deliver
          the pages, keep the service reliable, and protect against abuse or errors.
        </p>
      ),
    },
    {
      id: "cookies-and-storage",
      title: "Cookies and browser storage",
      content: (
        <p>
          This site itself does not set cookies. It uses two small browser storage items on your
          device to remember your light or dark theme choice and whether you dismissed the notice
          bar during your current session. See the{" "}
          <Link href="/cookie-policy" className="font-semibold text-[var(--accent)] underline">
            Cookie Policy
          </Link>{" "}
          for the full list.
        </p>
      ),
    },
    {
      id: "third-parties",
      title: "Third-party services",
      content: (
        <p>
          This site does not load third-party analytics, advertising networks, tracking pixels, or
          social media embeds. Fonts are self-hosted with the site files at build time so your
          browser does not contact external font servers. Some informational pages link to
          external resources such as fueleconomy.gov; if you follow an external link, that
          site&apos;s own privacy policy applies.
        </p>
      ),
    },
    {
      id: "retention-and-security",
      title: "Retention and security",
      content: (
        <p>
          Because calculator inputs stay in your browser, I do not store or retain them. Your
          theme preference stays in your browser until you clear site data, and the notice
          dismissal clears when your browser session ends. Any server logs kept by the hosting
          provider are governed by that provider&apos;s retention schedule.
        </p>
      ),
    },
    {
      id: "children",
      title: "Children",
      content: (
        <p>
          This site is a general utility for drivers and is not directed at children under 13. I do
          not knowingly collect personal data from children.
        </p>
      ),
    },
    {
      id: "international-transfers",
      title: "International transfers",
      content: (
        <p>
          The hosting provider that serves this site may process technical request logs on servers
          located in regions outside your own country or region.
        </p>
      ),
    },
    {
      id: "your-rights",
      title: "Your privacy rights",
      content: (
        <p>
          Depending on where you live (including under GDPR, UK GDPR, or California privacy laws),
          you may have rights to request access to, correction of, deletion of, or objection to the
          processing of personal data. Since I do not collect or store calculator inputs or account
          profiles, I generally hold no personal data about visitors; if you believe I hold any
          information about you, email me to ask.
        </p>
      ),
    },
    {
      id: "changes",
      title: "Changes to this policy",
      content: (
        <p>
          I may update this Privacy Policy if the site&apos;s features or tools change. When I do,
          I will update the Last updated date at the top of this page.
        </p>
      ),
    },
  ];

  return (
    <>
      <LegalPageLayout
        title="Privacy Policy"
        path={PAGE_PATH}
        shortVersion="Your calculator inputs stay in your browser and are never sent to me. This site sets no cookies, runs no analytics or ads, and uses browser storage only for your theme and notice dismissal."
        sections={sections}
      />
      <div
        hidden
        aria-hidden="true"
        dangerouslySetInnerHTML={{
          __html:
            "<!-- Future additions if enabled later: 1) Analytics section naming provider, purpose, opt-out, and consent gate; 2) Advertising section naming ad network, personalized vs non-personalized cookies, and opt-out; 3) Newsletter section naming email processor, double opt-in, and unsubscribe process. -->",
        }}
      />
    </>
  );
}
