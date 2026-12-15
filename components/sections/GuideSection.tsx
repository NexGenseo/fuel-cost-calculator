"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  GuideCallout,
  GuideInfographicFigure,
  GuideSectionTone,
  GuideTable,
  TONE_CSS_VAR,
} from "@/components/guide/GuidePrimitives";
import {
  GuideTocDesktop,
  GuideTocItem,
  GuideTocMobile,
} from "@/components/guide/GuideToc";

const FORMULA_UNITS_TABLE = [
  { unit: "L/100km", formula: "litres ÷ km × 100", better: "Lower" },
  { unit: "km/L", formula: "km ÷ litres", better: "Higher" },
  { unit: "MPG (US)", formula: "miles ÷ US gallons", better: "Higher" },
  { unit: "MPG (UK)", formula: "miles ÷ UK gallons", better: "Higher" },
] as const;

const CONVERSION_TABLE = [
  { l100: "5", mpgUs: "47.0", mpgUk: "56.5", kml: "20.0" },
  { l100: "6", mpgUs: "39.2", mpgUk: "47.1", kml: "16.7" },
  { l100: "7", mpgUs: "33.6", mpgUk: "40.4", kml: "14.3" },
  { l100: "8", mpgUs: "29.4", mpgUk: "35.3", kml: "12.5" },
  { l100: "10", mpgUs: "23.5", mpgUk: "28.2", kml: "10.0" },
  { l100: "12", mpgUs: "19.6", mpgUk: "23.5", kml: "8.3" },
] as const;

const VEHICLE_BENCHMARKS_TABLE = [
  { type: "Hybrid car", l100: "4–5.5", mpgUs: "43–59" },
  { type: "Small car", l100: "5–6.5", mpgUs: "36–47" },
  { type: "Family sedan or wagon", l100: "6.5–8.5", mpgUs: "28–36" },
  { type: "SUV or crossover", l100: "8–11", mpgUs: "21–29" },
  { type: "Pickup or large SUV", l100: "10–15", mpgUs: "16–24" },
] as const;

const FACTORS_TABLE = [
  {
    factor: "Speeding, hard acceleration and braking",
    effect: "Lower by 15% to 30% at highway speeds and 10% to 40% in stop-and-go traffic",
  },
  {
    factor: "Rooftop cargo box",
    effect: "Lower by 2% to 8% in the city and 6% to 17% on the highway",
  },
  {
    factor: "Extra weight",
    effect: "Lower by about 1% for every 45 kg (100 lb)",
  },
  {
    factor: "Tyre pressure",
    effect: "Correct pressure improves mileage by 0.6% on average, up to 3%",
  },
  {
    factor: "Idling",
    effect: "Burns about 1 to 2 litres an hour",
  },
] as const;

const TOC_ITEMS: ReadonlyArray<GuideTocItem> = [
  { id: "how-it-works", label: "How it works", tone: "violet" },
  { id: "converting-units", label: "Converting between units", tone: "violet" },
  { id: "full-tank-method", label: "Measure real consumption", tone: "teal" },
  { id: "benchmarks", label: "Good, average or high?", tone: "teal" },
  { id: "what-changes", label: "What changes consumption", tone: "rust" },
  { id: "official-vs-real", label: "Official vs real-world", tone: "rust" },
  { id: "limits-sources", label: "Limits & sources", tone: "green" },
];

function SectionH2({
  id,
  tone,
  children,
}: {
  id?: string;
  tone: GuideSectionTone;
  children: React.ReactNode;
}) {
  const color = TONE_CSS_VAR[tone];
  return (
    <div id={id} className="scroll-mt-16 pt-[56px] sm:pt-[72px]">
      <div className="mb-4 h-[3px] w-full" style={{ backgroundColor: color }} aria-hidden="true" />
      <h2
        className="guide-heading mb-4 text-[28px] font-bold leading-[1.2] tracking-[-0.015em] sm:text-[32px]"
        style={{ color }}
      >
        {children}
      </h2>
    </div>
  );
}

export function GuideSection() {
  return (
    <section
      id="guide"
      className="guide-root scroll-mt-16 border-t border-[var(--guide-border)] bg-[var(--guide-bg)] py-14 sm:py-16"
    >
      <div className="container-app grid gap-10 lg:grid-cols-[minmax(0,44rem)_260px] lg:justify-between lg:gap-12">
        <article className="min-w-0">
          {/* Intro */}
          <div>
            <p className="font-heading text-[14px] font-semibold text-[var(--guide-muted)]">
              Guide and reference · Updated December 2026
            </p>
            <div className="guide-prose mt-4 space-y-5">
              <p>
                Two cars drive the same 500 km. One burns 30 litres. The other burns 45. That is 6
                against 9 L/100km, a 50% gap that neither driver sees until they measure it. A fuel
                consumption calculator turns the distance you drove and the fuel you used into
                L/100km, km/L and MPG, so you know where your car stands.
              </p>
              <p>
                Enter the distance and the fuel it took to refill. The result shows in every common
                unit at once. Use km or miles, litres or gallons.
              </p>
            </div>

            <GuideCallout variant="privacy" title="Your data stays with you">
              This tool runs in your browser. Nothing you enter is sent or stored, and the page
              loads over HTTPS.
            </GuideCallout>

            <GuideTocMobile items={TOC_ITEMS} />
          </div>

          {/* How the fuel consumption calculator works */}
          <div>
            <SectionH2 id="how-it-works" tone="violet">
              How the fuel consumption calculator works
            </SectionH2>

            <GuideCallout variant="quick-answer" title="Quick answer">
              <strong>fuel consumption in L/100km = litres used ÷ km driven × 100</strong>. A car
              that burns 45 litres over 600 km uses <strong>7.5 L/100km</strong>. That equals{" "}
              <strong>13.3 km/L</strong> or <strong>31.4 US MPG</strong>.
            </GuideCallout>

            <GuideTable
              caption="Fuel consumption units and formulas"
              note="In miles: 360 miles on 12 US gallons is 30 MPG, or 7.8 L/100km."
              tone="violet"
              columns={[
                { key: "unit", header: "Unit" },
                { key: "formula", header: "Formula" },
                { key: "better", header: "Better when" },
              ]}
              rows={FORMULA_UNITS_TABLE}
            />
          </div>

          {/* Converting between units */}
          <div>
            <SectionH2 id="converting-units" tone="violet">
              Converting between units
            </SectionH2>
            <div className="guide-prose space-y-5">
              <p>
                US MPG = 235.215 ÷ L/100km. UK MPG = 282.481 ÷ L/100km. km/L = 100 ÷ L/100km.
              </p>
            </div>

            <GuideTable
              caption="Common fuel consumption unit conversions"
              tone="violet"
              columns={[
                { key: "l100", header: "L/100km" },
                { key: "mpgUs", header: "MPG (US)", align: "right" },
                { key: "mpgUk", header: "MPG (UK)", align: "right" },
                { key: "kml", header: "km/L", align: "right" },
              ]}
              rows={CONVERSION_TABLE}
            />

            <div className="guide-prose space-y-5">
              <p>
                A UK gallon (4.546 litres) is larger than a US gallon (3.785 litres), so the same
                car shows a higher UK MPG.
              </p>
              <p>
                MPG is not linear. Over 10,000 miles, going from 10 to 20 MPG saves 500 gallons.
                Going from 20 to 30 MPG saves about 167. L/100km avoids this trap, because equal
                drops always save equal fuel.
              </p>
            </div>
          </div>

          {/* How to measure your real fuel consumption */}
          <div>
            <SectionH2 id="full-tank-method" tone="teal">
              How to measure your real fuel consumption
            </SectionH2>
            <div className="guide-prose space-y-5">
              <p>
                The full tank method measures consumption from the fuel you actually put in, on
                roads you actually drive.
              </p>
            </div>

            <ol className="my-5 space-y-3 border-l-2 border-[var(--guide-border)] pl-5 font-heading text-[16px] text-[var(--guide-ink)]">
              <li>
                <strong>1.</strong> Fill the tank until the pump clicks off the first time. Do not
                top off. Reset the trip meter.
              </li>
              <li>
                <strong>2.</strong> Drive as you normally do until the tank is at least half empty.
              </li>
              <li>
                <strong>3.</strong> Refill at the same pump and stop at the first click. Note the
                fuel added and the trip meter reading.
              </li>
              <li>
                <strong>4.</strong> Enter both numbers in the fuel consumption calculator.
              </li>
            </ol>

            <GuideInfographicFigure
              src="/images/infographic-full-tank-method.webp"
              alt="4-step Full Tank Method infographic: 1. Fill to first click and reset trip, 2. Drive until at least half empty, 3. Refill and record both numbers, 4. Average 3 tanks for accuracy (125.0 L divided by 1,807 km = 6.92 L/100km)"
              caption="The 4-step full tank method: measure real-world fuel consumption over multiple refills."
              tone="teal"
            />

            <div className="guide-prose space-y-5">
              <p>
                Log a few tanks, then divide total litres by total km. Three tanks covering 1,807 km
                on 125.0 litres give 6.92 L/100km. One tank alone can swing by several percent with
                the city and highway mix.
              </p>
              <p>
                Your car’s trip computer estimates from engine data, not from fuel you added, so
                check it once against a full tank.
              </p>
            </div>
          </div>

          {/* Is your fuel consumption good, average or high? */}
          <div>
            <SectionH2 id="benchmarks" tone="teal">
              Is your fuel consumption good, average or high?
            </SectionH2>
            <div className="guide-prose space-y-5">
              <p>There is no single good number. Compare your result with cars in the same class.</p>
            </div>

            <GuideTable
              caption="Typical fuel consumption by vehicle class"
              note="These are rounded examples for typical road cars, not ratings for specific models. If your result is above the range for your class, check tyre pressure, load and driving habits first."
              tone="teal"
              columns={[
                { key: "type", header: "Vehicle type" },
                { key: "l100", header: "L/100km", align: "right" },
                { key: "mpgUs", header: "MPG (US)", align: "right" },
              ]}
              rows={VEHICLE_BENCHMARKS_TABLE}
            />
          </div>

          {/* What changes your fuel consumption */}
          <div>
            <SectionH2 id="what-changes" tone="rust">
              What changes your fuel consumption
            </SectionH2>
            <div className="guide-prose space-y-5">
              <p>
                The U.S. Department of Energy (fueleconomy.gov) lists these effects on fuel
                economy:
              </p>
            </div>

            <GuideTable
              caption="Factors that change real-world fuel consumption"
              note="Cold weather, short trips, hills and headwinds also raise consumption."
              tone="rust"
              columns={[
                { key: "factor", header: "Factor" },
                { key: "effect", header: "Effect" },
              ]}
              rows={FACTORS_TABLE}
            />

            <GuideInfographicFigure
              src="/images/infographic-mpg-factors.webp"
              alt="Infographic showing real-world factors that change fuel economy: highway speeding -15% to 40%, rooftop cargo box -2% to 17%, extra cargo weight -1% per 45 kg, engine idling 1 to 2 L/hr, and proper tyre pressure +0.6% to 3%"
              caption="Real-world fuel consumption effects from U.S. Department of Energy (fueleconomy.gov) data."
              tone="rust"
            />
          </div>

          {/* Official figures vs real-world use */}
          <div>
            <SectionH2 id="official-vs-real" tone="rust">
              Official figures vs real-world use
            </SectionH2>
            <div className="guide-prose space-y-5">
              <p>
                Official figures come from laboratory tests. The EPA publishes US ratings on{" "}
                <a
                  href="https://www.fueleconomy.gov/feg/findacar.shtml"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--guide-rust)] underline underline-offset-2"
                >
                  fueleconomy.gov
                </a>
                , and new cars in Europe and the UK are rated under WLTP.
              </p>
              <p>
                Real driving runs higher. The International Council on Clean Transportation (ICCT)
                analyzed on-board data from about 8 million European cars registered from 2021 to
                2023. It found that real-world CO2 emissions of combustion-engine cars ran 19% above
                official values in 2023 (
                <a
                  href="https://theicct.org/publication/real-world-co2-emission-values-vehicles-europe-jun26/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--guide-rust)] underline underline-offset-2"
                >
                  ICCT report
                </a>
                ). CO2 follows the fuel a car burns, so real fuel use runs above the brochure too.
              </p>
              <p>Use the official figure to compare models. Use your measured figure for your own car.</p>
            </div>
          </div>

          {/* What this calculator can't do */}
          <div>
            <SectionH2 id="limits-sources" tone="rust">
              What this calculator can’t do
            </SectionH2>
            <ul className="my-5 space-y-2.5 font-heading text-[15px] text-[var(--guide-ink)]">
              <li className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--guide-rust)]"
                />
                <span>
                  It does not read data from your car. Accuracy depends on the distance and fuel
                  you enter.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--guide-rust)]"
                />
                <span>One tank can mislead. Average several tanks.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--guide-rust)]"
                />
                <span>
                  It does not cover electric vehicles. For an EV, divide kWh used by distance and
                  multiply by 100 to get kWh per 100 km.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--guide-rust)]"
                />
                <span>
                  Plug-in hybrids need care. The tool counts fuel only, so electricity from the grid
                  is left out.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--guide-green)]"
                />
                <span>
                  No data is saved. The tool runs in your browser and stores nothing you enter.
                </span>
              </li>
            </ul>
          </div>

          {/* Sources and updates */}
          <div>
            <SectionH2 tone="green">Sources and updates</SectionH2>
            <div className="guide-prose space-y-5">
              <p>
                The formulas are standard. Conversions use exact factors: 1 US gallon = 3.785411784
                litres, 1 UK gallon = 4.54609 litres, and 1 mile = 1.609344 km. Driving-effect
                figures come from fueleconomy.gov (U.S. Department of Energy and EPA). The real-world
                gap comes from the ICCT. In the UK, the Vehicle Certification Agency publishes
                official figures for new cars.
              </p>
              <p>Last updated December 2026.</p>
            </div>
          </div>

          {/* Related calculators */}
          <div className="my-8 rounded-[6px] border border-[var(--guide-border)] bg-[var(--guide-chrome)] p-5">
            <h2 className="guide-heading text-[20px] font-bold text-[var(--guide-ink)]">
              Related calculators
            </h2>
            <p className="guide-prose mt-1.5 text-[16px] text-[var(--guide-muted)]">
              Want to price a drive? Use the fuel cost calculator on the homepage.
            </p>
            <div className="mt-4">
              <Link
                href="/"
                className="inline-flex min-h-[40px] items-center gap-1.5 font-heading text-[15px] font-semibold text-[var(--guide-violet)] underline underline-offset-2"
              >
                Fuel cost calculator
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>

        <GuideTocDesktop items={TOC_ITEMS} />
      </div>
    </section>
  );
}
