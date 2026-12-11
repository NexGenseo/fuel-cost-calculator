import Link from "next/link";
import type { Metadata } from "next";
import { LegalPageLayout, LegalSection } from "@/components/sections/LegalPageLayout";
import { Table } from "@/components/ui";
import { SITE_CONFIG, getCanonicalUrl } from "@/lib/seo/site";

const PAGE_PATH = "/methodology";
const PAGE_TITLE = `Methodology | ${SITE_CONFIG.siteName}`;
const PAGE_DESC =
  "Exact fuel cost, fuel consumption, unit conversion constants, and CO2 assumptions used by our calculators.";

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

const CONSTANTS_ROWS = [
  { name: "1 mile", value: "1.609344 km", note: "International mile" },
  { name: "1 US gallon", value: "3.785411784 L", note: "US liquid gallon" },
  { name: "1 UK gallon", value: "4.54609 L", note: "Imperial gallon" },
  { name: "MPG (US) factor", value: "235.215 / L/100km", note: "Conversion constant" },
  { name: "MPG (UK) factor", value: "282.481 / L/100km", note: "Conversion constant" },
  { name: "Petrol CO2", value: "2.31 kg / L", note: "Approximate tailpipe factor" },
  { name: "Diesel CO2", value: "2.68 kg / L", note: "Approximate tailpipe factor" },
] as const;

export default function MethodologyPage() {
  const sections: ReadonlyArray<LegalSection> = [
    {
      id: "browser-execution",
      title: "Browser-only calculation",
      content: (
        <p>
          All calculations run in your browser using pure client-side TypeScript functions. Nothing
          is stored on a server or transmitted when you compute a result. Numbers are kept in full
          precision internally and rounded only for display.
        </p>
      ),
    },
    {
      id: "core-formulas",
      title: "Core formulas",
      content: (
        <ul className="list-disc space-y-2 ps-5">
          <li>
            <strong>Drive cost:</strong> Convert distance and economy to compatible units, compute{" "}
            <code className="font-mono">Fuel used = Distance / Economy</code>, then{" "}
            <code className="font-mono">Cost = Fuel used x Price</code>. Round trip doubles the
            distance.
          </li>
          <li>
            <strong>Gas budget:</strong>{" "}
            <code className="font-mono">Fuel bought = Budget / Price</code>, then{" "}
            <code className="font-mono">Distance = Fuel bought x Economy</code>.
          </li>
          <li>
            <strong>Fill-up cost:</strong>{" "}
            <code className="font-mono">Fuel needed = Tank size x (1 - Fraction left)</code>,
            where Empty = 0, 1/4 = 0.25, 1/2 = 0.5, and 3/4 = 0.75.
          </li>
          <li>
            <strong>Fuel consumption:</strong>{" "}
            <code className="font-mono">L/100km = (Litres / km) x 100</code>,{" "}
            <code className="font-mono">km/L = km / Litres</code>, and{" "}
            <code className="font-mono">MPG = Miles / Gallons</code>.
          </li>
        </ul>
      ),
    },
    {
      id: "unit-constants",
      title: "Unit conversions and constants",
      content: (
        <Table
          caption="Exact conversion constants used in Fuel Cost Calculator"
          getRowKey={(r) => r.name}
          columns={[
            { key: "name", header: "Constant", render: (r) => r.name },
            { key: "value", header: "Value", render: (r) => <code className="font-mono">{r.value}</code> },
            { key: "note", header: "Notes", render: (r) => r.note },
          ]}
          rows={CONSTANTS_ROWS}
        />
      ),
    },
    {
      id: "sources-and-prices",
      title: "Sources and example prices",
      content: (
        <p>
          General efficiency tips and driving guidance are attributed to the US Department of
          Energy at{" "}
          <a
            href="https://www.fueleconomy.gov/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[var(--accent)] underline"
          >
            fueleconomy.gov
          </a>
          . This site does not publish live fuel prices; any price prefilled in the{" "}
          <Link href="/" className="font-semibold text-[var(--accent)] underline">
            Fuel Cost Calculator
          </Link>{" "}
          or shown in a table is an example price only. See our{" "}
          <Link href="/disclaimer" className="font-semibold text-[var(--accent)] underline">
            Disclaimer
          </Link>{" "}
          for estimate limits.
        </p>
      ),
    },
  ];

  return (
    <LegalPageLayout
      title="Methodology"
      path={PAGE_PATH}
      shortVersion="Every calculator runs locally in your browser using exact international unit conversions. Example tables are generated from the same calculation library."
      sections={sections}
    />
  );
}
