import Link from "next/link";
import type { Metadata } from "next";
import { LegalPageLayout, LegalSection } from "@/components/sections/LegalPageLayout";
import { Table } from "@/components/ui";
import { SITE_CONFIG, getCanonicalUrl } from "@/lib/seo/site";

const PAGE_PATH = "/cookie-policy";
const PAGE_TITLE = `Cookie Policy | ${SITE_CONFIG.siteName}`;
const PAGE_DESC =
  "Details on cookies and browser storage used by Fuel Cost Calculator, including theme and notice preferences.";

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

interface StorageRow {
  name: string;
  type: string;
  purpose: string;
  duration: string;
  party: string;
}

const STORAGE_ITEMS: ReadonlyArray<StorageRow> = [
  {
    name: "fm-theme",
    type: "localStorage",
    purpose: "Remembers your light or dark theme selection.",
    duration: "Until cleared in browser",
    party: "First party",
  },
  {
    name: "fm-notice-dismissed",
    type: "sessionStorage",
    purpose: "Remembers if you closed the notice bar during this visit.",
    duration: "Browser session",
    party: "First party",
  },
];

export default function CookiePolicyPage() {
  const sections: ReadonlyArray<LegalSection> = [
    {
      id: "what-they-are",
      title: "What cookies and browser storage are",
      content: (
        <p>
          Cookies are small text files a website can ask your browser to store. Modern browsers also
          provide localStorage and sessionStorage, which let a page remember simple preferences on
          your device without sending them on every server request.
        </p>
      ),
    },
    {
      id: "what-this-site-uses",
      title: "What this site sets",
      content: (
        <>
          <p>
            The site itself does not set cookies. It uses only the two first-party browser storage
            entries listed below. No analytics, advertising, or third-party tracking cookies are
            used.
          </p>
          <Table
            caption="Browser storage items used by Fuel Cost Calculator"
            getRowKey={(r) => r.name}
            columns={[
              { key: "name", header: "Name", render: (r) => <code className="font-mono">{r.name}</code> },
              { key: "type", header: "Storage", render: (r) => r.type },
              { key: "purpose", header: "Purpose", render: (r) => r.purpose },
              { key: "duration", header: "Duration", render: (r) => r.duration },
              { key: "party", header: "Party", render: (r) => r.party },
            ]}
            rows={STORAGE_ITEMS}
          />
          <p>
            The hosting provider that serves this site, or any optional analytics or advertising
            service enabled later, may set technical or service cookies of its own. For more details
            on how data is handled, read the{" "}
            <Link href="/privacy-policy" className="font-semibold text-[var(--accent)] underline">
              Privacy Policy
            </Link>
            .
          </p>
        </>
      ),
    },
    {
      id: "how-to-control",
      title: "How to control or clear storage",
      content: (
        <p>
          You can clear cookies and site storage at any time in your browser settings under Privacy
          or Site Data. Clearing storage will reset your saved theme preference back to the default
          light theme and show the notice bar again.
        </p>
      ),
    },
  ];

  return (
    <LegalPageLayout
      title="Cookie Policy"
      path={PAGE_PATH}
      shortVersion="The site itself does not set cookies. It uses two first-party browser storage keys (fm-theme and fm-notice-dismissed) to remember your theme and notice dismissal."
      sections={sections}
    />
  );
}
