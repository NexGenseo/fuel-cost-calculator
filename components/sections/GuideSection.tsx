import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { fromLPer100km } from "@/lib/calc";
import { SITE_CONFIG } from "@/lib/seo/site";
import { Callout, Card, Table } from "@/components/ui";

const CONVERSION_STEPS = [4, 5, 6, 7, 8, 9, 10, 12, 14, 16];

export function GuideSection() {
  const conversionRows = CONVERSION_STEPS.map((l100) => ({
    l100,
    kml: fromLPer100km(l100, "km_per_l"),
    mpgUs: fromLPer100km(l100, "mpg_us"),
    mpgUk: fromLPer100km(l100, "mpg_uk"),
  }));

  return (
    <section id="guide" className="border-t border-[var(--line)] bg-[var(--surface)] py-14 sm:py-16">
      <div className="container-app space-y-12">
        <div className="reading-col space-y-3">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)] sm:text-3xl">
            How Fuel Consumption Is Calculated
          </h2>
          <p className="text-[var(--ink-2)]">
            Fuel consumption measures how much fuel a vehicle uses over a fixed distance (such as{" "}
            <strong>L/100km</strong>, where lower is better), while fuel economy measures how far
            it travels per unit of fuel (such as <strong>km/L</strong> or <strong>MPG</strong>,
            where higher is better).
          </p>
        </div>

        {/* 4 Formula Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
              L/100km
            </div>
            <p className="mt-2 font-mono text-sm font-bold text-[var(--ink)]">
              (Litres ÷ km) × 100
            </p>
            <p className="mt-1.5 text-xs text-[var(--muted)]">
              Example: 41.6 L ÷ 520 km × 100 = <strong>8.00 L/100km</strong>
            </p>
          </Card>

          <Card>
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
              km/L
            </div>
            <p className="mt-2 font-mono text-sm font-bold text-[var(--ink)]">km ÷ Litres</p>
            <p className="mt-1.5 text-xs text-[var(--muted)]">
              Example: 520 km ÷ 41.6 L = <strong>12.50 km/L</strong>
            </p>
          </Card>

          <Card>
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
              MPG (US)
            </div>
            <p className="mt-2 font-mono text-sm font-bold text-[var(--ink)]">235.215 ÷ L/100km</p>
            <p className="mt-1.5 text-xs text-[var(--muted)]">
              Example: 235.215 ÷ 8.0 = <strong>29.4 MPG (US)</strong>
            </p>
          </Card>

          <Card>
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
              MPG (UK)
            </div>
            <p className="mt-2 font-mono text-sm font-bold text-[var(--ink)]">282.481 ÷ L/100km</p>
            <p className="mt-1.5 text-xs text-[var(--muted)]">
              Example: 282.481 ÷ 8.0 = <strong>35.3 MPG (UK)</strong>
            </p>
          </Card>
        </div>

        {/* Quick Conversion Table */}
        <div className="reading-col space-y-4">
          <h3 className="font-heading text-xl font-bold text-[var(--ink)]">
            Quick Conversion Table
          </h3>
          <Table
            caption="Quick fuel consumption conversions between L/100km, km/L, MPG US, and MPG UK"
            getRowKey={(r) => String(r.l100)}
            columns={[
              { key: "l100", header: "L/100km", render: (r) => r.l100.toFixed(1) },
              { key: "kml", header: "km/L", render: (r) => r.kml.toFixed(2) },
              { key: "mpgUs", header: "MPG (US)", render: (r) => r.mpgUs.toFixed(1) },
              { key: "mpgUk", header: "MPG (UK)", render: (r) => r.mpgUk.toFixed(1) },
            ]}
            rows={conversionRows}
          />
        </div>

        {/* Full-tank method & Methodology */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Callout variant="tip" title="Full-Tank Method (Most Accurate)">
            Fill your tank until the pump clicks off and reset your trip odometer. On your next
            fill-up, record the distance driven and the litres or gallons added. Repeat over 2 to 3
            tanks for a reliable real-world average.
          </Callout>

          <Callout variant="note" title="Methodology & Constants">
            Uses 1 mile = 1.609344 km, 1 US gal = 3.78541 L, and 1 UK gal = 4.54609 L. CO₂
            estimates assume 2.31 kg/L (petrol) and 2.68 kg/L (diesel). Updated{" "}
            {SITE_CONFIG.lastUpdated}.
          </Callout>
        </div>

        {/* Cross-link to Fuel Cost Calculator */}
        <Card className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
              Related Calculator
            </div>
            <h3 className="font-heading text-lg font-bold text-[var(--ink)]">
              Know your fuel economy? Work out what your drive costs.
            </h3>
            <p className="text-xs text-[var(--muted)]">
              Estimate drive cost, see how far your gas budget goes, and calculate fill-up costs.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2 rounded-[var(--r-pill)] bg-[var(--accent)] px-5 py-2.5 text-sm font-bold text-[var(--accent-ink)] transition hover:bg-[var(--accent-hover)]"
          >
            Open Fuel Cost
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Card>
      </div>
    </section>
  );
}
