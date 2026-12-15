"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import {
  FuelPumpReceipt,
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
import {
  FormulaFlowGraphic,
  HeroComparisonGraphic,
  MpgFactorsGraphic,
  PriceSensitivityGraphic,
  RoundTripSplitGraphic,
  VehicleTypeBarsGraphic,
  useSharedInfographicObserver,
} from "@/components/guide/Infographics";

const UNITS_EXPLAINED_TABLE = [
  {
    unit: "MPG (US)",
    meaning: "Miles per US gallon (3.785 L).",
    direction: "Higher is better",
  },
  {
    unit: "MPG (UK)",
    meaning: "Miles per UK gallon (4.546 L).",
    direction: "Higher is better",
  },
  {
    unit: "L/100km",
    meaning: "Litres burned per 100 km.",
    direction: "Lower is better",
  },
  {
    unit: "km/L",
    meaning: "Kilometres per litre.",
    direction: "Higher is better",
  },
] as const;

const UNITS_TABLE = [
  { l100: "6", mpgUs: "39.2", mpgUk: "47.1", kml: "16.7" },
  { l100: "8", mpgUs: "29.4", mpgUk: "35.3", kml: "12.5" },
  { l100: "10", mpgUs: "23.5", mpgUk: "28.2", kml: "10.0" },
] as const;

const DISTANCE_COST_TABLE = [
  { distance: "30 miles (48 km)", fuel: "0.9 gal", cost: "$3.38" },
  { distance: "50 miles (80 km)", fuel: "1.6 gal", cost: "$5.63" },
  { distance: "100 miles (161 km)", fuel: "3.1 gal", cost: "$11.25" },
  { distance: "250 miles (402 km)", fuel: "7.8 gal", cost: "$28.13" },
  { distance: "500 miles (805 km)", fuel: "15.6 gal", cost: "$56.25" },
  {
    distance: "1,000 miles (1,609 km)",
    fuel: "31.3 gal",
    cost: "$112.50",
    _highlight: true,
  },
  { distance: "1,200 miles (1,931 km)", fuel: "37.5 gal", cost: "$135.00" },
  { distance: "2,000 miles (3,219 km)", fuel: "62.5 gal", cost: "$225.00" },
] as const;

const GALLONS_COST_TABLE = [
  { gallons: "5", litres: "18.9", cost: "$18.00" },
  { gallons: "10", litres: "37.9", cost: "$36.00" },
  { gallons: "12", litres: "45.4", cost: "$43.20" },
  { gallons: "15", litres: "56.8", cost: "$54.00" },
  { gallons: "18", litres: "68.1", cost: "$64.80" },
  { gallons: "20", litres: "75.7", cost: "$72.00" },
  { gallons: "25", litres: "94.6", cost: "$90.00" },
] as const;

const DRIVE_TIME_TABLE = [
  { time: "1 hour", distance: "60 miles (97 km)", fuel: "1.9 gal", cost: "$6.75" },
  { time: "2 hours", distance: "120 miles (193 km)", fuel: "3.8 gal", cost: "$13.50" },
  { time: "4 hours", distance: "240 miles (386 km)", fuel: "7.5 gal", cost: "$27.00" },
  { time: "9 hours", distance: "540 miles (869 km)", fuel: "16.9 gal", cost: "$60.75" },
  { time: "12 hours", distance: "720 miles (1,159 km)", fuel: "22.5 gal", cost: "$81.00" },
] as const;

const BUDGET_TABLE = [
  { budget: "$10", gallons: "2.8", distance: "89 miles (143 km)" },
  { budget: "$20", gallons: "5.6", distance: "178 miles (286 km)" },
  { budget: "$40", gallons: "11.1", distance: "356 miles (572 km)" },
  { budget: "$50", gallons: "13.9", distance: "444 miles (715 km)" },
] as const;

const ANNUAL_TABLE = [
  { miles: "5,000", cost: "$562.50" },
  { miles: "10,000", cost: "$1,125.00" },
  { miles: "15,000", cost: "$1,687.50" },
  { miles: "20,000", cost: "$2,250.00" },
] as const;

const VEHICLE_COST_TABLE = [
  { vehicle: "Hybrid", economy: "50 MPG", l100: "4.7", cost100: "$7.20", perMile: "7.2¢" },
  { vehicle: "Compact", economy: "35 MPG", l100: "6.7", cost100: "$10.29", perMile: "10.3¢" },
  { vehicle: "Sedan", economy: "30 MPG", l100: "7.8", cost100: "$12.00", perMile: "12.0¢" },
  { vehicle: "SUV", economy: "24 MPG", l100: "9.8", cost100: "$15.00", perMile: "15.0¢" },
  { vehicle: "Pickup", economy: "18 MPG", l100: "13.1", cost100: "$20.00", perMile: "20.0¢" },
  { vehicle: "RV", economy: "10 MPG", l100: "23.5", cost100: "$36.00", perMile: "36.0¢" },
] as const;

const PRICE_SENSITIVITY_TABLE = [
  { price: "$3.20", cost: "$30.00" },
  { price: "$3.60", cost: "$33.75", _highlight: true },
  { price: "$3.96 (10% higher)", cost: "$37.13" },
  { price: "$4.00", cost: "$37.50" },
] as const;

const TOC_ITEMS: ReadonlyArray<GuideTocItem> = [
  { id: "how-it-works", label: "How it works", tone: "violet" },
  { id: "formula", label: "Fuel cost formula", tone: "violet" },
  { id: "units", label: "Fuel economy units", tone: "violet" },
  { id: "modes", label: "Three calculator modes", tone: "violet" },
  { id: "distance-tables", label: "Gas cost by distance", tone: "teal" },
  { id: "budget-range", label: "Budget & fuel needed", tone: "teal" },
  { id: "round-trip", label: "Round trips & splitting", tone: "teal" },
  { id: "annual-cost", label: "Monthly & yearly cost", tone: "teal" },
  { id: "vehicle-type", label: "Cost by vehicle type", tone: "teal" },
  { id: "price-impact", label: "Price changes", tone: "teal" },
  { id: "real-mpg", label: "Real-world MPG", tone: "rust" },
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
    <div id={id} className="scroll-mt-20 pt-[56px] sm:pt-[72px]">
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

function SectionH3({
  id,
  children,
}: {
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <h3
      id={id}
      className="guide-heading mb-3 mt-[40px] scroll-mt-20 text-[20px] font-semibold leading-[1.3] text-[var(--guide-ink)] sm:text-[22px]"
    >
      {children}
    </h3>
  );
}

export function FuelCostGuideSection() {
  const guideRef = React.useRef<HTMLElement>(null);
  useSharedInfographicObserver(guideRef);

  return (
    <section
      ref={guideRef}
      id="guide"
      className="guide-root scroll-mt-16 border-t border-[var(--guide-border)] bg-[var(--guide-bg)] py-14 sm:py-16"
    >
      <div className="container-app grid gap-10 lg:grid-cols-[minmax(0,44rem)_260px] lg:justify-between lg:gap-12">
        {/* Main Editorial Column */}
        <article className="min-w-0">
          {/* Intro + Proportional 32 MPG vs 16 MPG Bar Chart */}
          <div>
            <p className="font-heading text-[14px] font-semibold text-[var(--guide-muted)]">
              Guide and reference · Updated December 2026
            </p>
            <h2 className="guide-heading mt-2 mb-5 text-[28px] font-bold leading-[1.2] tracking-[-0.015em] text-[var(--guide-ink)] sm:text-[32px]">
              Fuel Cost Calculator: See What Any Drive Costs
            </h2>

            <HeroComparisonGraphic />

            <div className="guide-prose mt-6 space-y-5">
              <p>
                The same 1,000-mile drive costs $112.50 in a car that gets 32 MPG and $225 in a
                truck that gets 16 MPG, with gas at $3.60 a gallon. Half the fuel economy doubles
                the bill. A fuel cost calculator shows you that gap before you leave, so you can
                budget the trip, compare vehicles or split the cost fairly.
              </p>
              <p>
                Enter your distance, fuel economy and fuel price. The tool returns the cost of the
                drive, the fuel you need, and your cost per mile or kilometre. It also splits the
                cost between passengers.
              </p>
              <p>
                Switch between miles and km. Enter fuel economy in MPG, L/100km or km/L. Pick your
                currency. The result updates as you type.
              </p>
            </div>

            <GuideCallout variant="privacy" title="Your data stays with you">
              This tool runs in your browser. Nothing you enter is sent or stored, and the page
              loads over HTTPS. The fuel price field starts with an example price. Replace it with
              the price you pay at the pump.
            </GuideCallout>

            <GuideTocMobile items={TOC_ITEMS} />
          </div>

          {/* Understand (Violet): How the fuel cost calculator works */}
          <div>
            <SectionH2 id="how-it-works" tone="violet">
              How the fuel cost calculator works
            </SectionH2>

            <GuideCallout variant="quick-answer" title="Quick answer">
              <strong>fuel cost = distance ÷ fuel economy × fuel price</strong>. A 300-mile drive at
              32 MPG, with gas at $3.60 a gallon, uses 9.4 gallons and costs{" "}
              <strong>$33.75</strong>.
            </GuideCallout>

            <div className="guide-prose space-y-5">
              <p>
                The calculator does this math for you. It also shows your cost per mile or km,
                one-way and round-trip cost, and cost per person.
              </p>
            </div>

            <SectionH3 id="formula">The fuel cost formula</SectionH3>
            <div className="guide-prose space-y-5">
              <p>
                Fuel cost is the money you spend on the fuel a drive uses. Two steps give you the
                number:
              </p>
            </div>

            <FormulaFlowGraphic />

            <GuideInfographicFigure
              src="/images/infographic-fuel-cost-formula.webp"
              alt="Infographic showing the fuel cost formula: 300 miles divided by 32 MPG equals 9.375 gallons, multiplied by $3.60 per gallon equals $33.75"
              caption="Visual summary: divide distance by fuel economy, then multiply by fuel price ($33.75 for 300 miles at 32 MPG and $3.60/gal)."
              tone="violet"
            />

            {/* Two-row equation block */}
            <div className="my-6 divide-y divide-[var(--guide-border)] rounded-[6px] border border-[var(--guide-border)] bg-[var(--guide-chrome)] px-5 font-heading">
              <div className="flex items-center gap-4 py-4">
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] bg-[var(--guide-bg)] text-[22px] font-bold text-[var(--guide-violet)]"
                >
                  ÷
                </span>
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-[var(--guide-muted)]">
                    Step 1: Fuel needed
                  </p>
                  <p className="text-[16px] font-bold text-[var(--guide-ink)]">
                    Fuel used = distance ÷ fuel economy (in MPG)
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 py-4">
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] bg-[var(--guide-bg)] text-[22px] font-bold text-[var(--guide-violet)]"
                >
                  ×
                </span>
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-[var(--guide-muted)]">
                    Step 2: Total cost
                  </p>
                  <p className="text-[16px] font-bold text-[var(--guide-ink)]">
                    Fuel cost = fuel used × price per gallon
                  </p>
                </div>
              </div>
            </div>

            <div className="guide-prose space-y-5">
              <p>
                In metric units,{" "}
                <strong>litres used = distance in km × L/100km ÷ 100</strong>. Then multiply the
                litres by the price per litre.
              </p>
            </div>

            {/* Fuel-pump receipts: Miles & Kilometres side by side on desktop */}
            <div className="my-6 grid gap-6 sm:grid-cols-2">
              <FuelPumpReceipt
                title="Worked example in miles"
                subtitle="300 miles · 32 MPG · $3.60/gal"
                lines={[
                  { label: "Distance", value: "300 miles" },
                  { label: "Fuel economy", value: "32 MPG" },
                  { label: "Fuel used (300 ÷ 32)", value: "9.375 gal" },
                  { label: "Example price", value: "$3.60 / gal" },
                  { label: "Cost per mile", value: "$0.1125" },
                ]}
                totalLabel="Fuel cost"
                totalValue="$33.75"
                footnote="About 11 cents per mile."
              />

              <FuelPumpReceipt
                title="Worked example in kilometres"
                subtitle="480 km · 7.4 L/100km · 1.80/L"
                lines={[
                  { label: "Distance", value: "480 km" },
                  { label: "Fuel economy", value: "7.4 L/100km" },
                  { label: "Fuel used (480 × 7.4 ÷ 100)", value: "35.52 L" },
                  { label: "Example price", value: "1.80 / L" },
                  { label: "Cost per km", value: "0.1332" },
                ]}
                totalLabel="Fuel cost"
                totalValue="63.94"
                footnote="The currency does not change the math."
              />
            </div>

            <SectionH3>Cost per mile and cost per km</SectionH3>
            <div className="guide-prose space-y-5">
              <p>
                Cost per mile is the price per gallon divided by your MPG. At $3.60 and 32 MPG,
                that is <strong>$0.1125</strong> per mile. Cost per km is the price per litre ×
                L/100km ÷ 100. At 1.80 and 7.4 L/100km, that is <strong>0.1332</strong> per km.
              </p>
              <p>
                This number covers fuel only. Insurance, tyres and repairs come on top.
              </p>
            </div>

            <SectionH3 id="units">Fuel economy units explained</SectionH3>
            <div className="guide-prose space-y-5">
              <p>
                Fuel economy measures how far a vehicle travels on a set amount of fuel, or how much
                fuel it burns over a set distance. Four units are common:
              </p>
            </div>

            <GuideTable
              caption="Fuel economy units compared"
              note="UK gallons are larger than US gallons, so the same car shows a higher UK MPG number."
              tone="violet"
              columns={[
                { key: "unit", header: "Unit" },
                { key: "meaning", header: "What it measures" },
                { key: "direction", header: "Better when" },
              ]}
              rows={UNITS_EXPLAINED_TABLE}
            />

            <GuideTable
              caption="Common fuel economy unit conversions"
              note="To convert, divide 235.2 by the L/100km figure to get US MPG."
              tone="violet"
              columns={[
                { key: "l100", header: "L/100km" },
                { key: "mpgUs", header: "MPG (US)", align: "right" },
                { key: "mpgUk", header: "MPG (UK)", align: "right" },
                { key: "kml", header: "km/L", align: "right" },
              ]}
              rows={UNITS_TABLE}
            />

            <GuideCallout variant="example-price" title="Why UK MPG looks higher than US MPG">
              A UK gallon (4.546 litres) is bigger than a US gallon (3.785 litres). The same car
              shows a higher UK MPG number. A car at 30 US MPG is about 36 UK MPG.
            </GuideCallout>
          </div>

          {/* Understand (Violet): Three ways to use the calculator */}
          <div>
            <SectionH2 id="modes" tone="violet">
              Three ways to use the calculator
            </SectionH2>
            <div className="guide-prose space-y-5">
              <p>
                The fuel cost calculator has three modes. Pick the one that matches your question.
              </p>
            </div>

            <dl className="my-6 divide-y divide-[var(--guide-border)] border-y border-[var(--guide-border)]">
              <div className="py-4 sm:grid sm:grid-cols-[150px_1fr] sm:gap-4">
                <dt className="font-heading text-[16px] font-bold text-[var(--guide-ink)]">
                  Drive cost
                </dt>
                <dd className="guide-prose mt-1 sm:mt-0">
                  Enter distance, fuel economy and fuel price. You get the total cost, fuel used,
                  cost per mile or km, and the one-way and round-trip cost. Add the number of people
                  to split the bill.
                </dd>
              </div>
              <div className="py-4 sm:grid sm:grid-cols-[150px_1fr] sm:gap-4">
                <dt className="font-heading text-[16px] font-bold text-[var(--guide-ink)]">
                  Gas budget
                </dt>
                <dd className="guide-prose mt-1 sm:mt-0">
                  Start with what you want to spend. The tool shows how far that money takes you at
                  your fuel economy and price.
                </dd>
              </div>
              <div className="py-4 sm:grid sm:grid-cols-[150px_1fr] sm:gap-4">
                <dt className="font-heading text-[16px] font-bold text-[var(--guide-ink)]">
                  Fill-up cost
                </dt>
                <dd className="guide-prose mt-1 sm:mt-0">
                  See what a tank of fuel costs at the price you enter.
                </dd>
              </div>
            </dl>

            <SectionH3>Vehicle presets</SectionH3>
            <div className="guide-prose space-y-5">
              <p>
                Tap Compact, Sedan, SUV, Pickup or Hybrid to load a typical fuel economy. These are
                starting points. Edit the number to match your own vehicle.
              </p>
              <p>
                When you finish, copy the link, copy a summary, or print the result as a PDF.
              </p>
            </div>
          </div>

          {/* Look up numbers (Teal): Gas cost by distance */}
          <div>
            <SectionH2 id="distance-tables" tone="teal">
              Gas cost by distance
            </SectionH2>
            <div className="guide-prose space-y-5">
              <p>
                The tables below use 32 MPG (about 7.4 L/100km) and an example price of $3.60 per
                gallon. Your numbers will differ. Enter your own fuel economy and price in the tool
                for an exact result.
              </p>
            </div>

            <div className="space-y-10">
              <div>
                <SectionH3>Cost for 30 to 2,000 miles</SectionH3>
                <GuideTable
                  caption="Cost for 30 to 2,000 miles at 32 MPG and $3.60 per gallon"
                  note="Assumes 32 MPG and example price of $3.60 per US gallon. Highlighted row matches the 1,000-mile comparison above."
                  tone="teal"
                  columns={[
                    { key: "distance", header: "Distance" },
                    { key: "fuel", header: "Fuel used" },
                    { key: "cost", header: "Cost", align: "right" },
                  ]}
                  rows={DISTANCE_COST_TABLE}
                />
              </div>

              <div>
                <SectionH3>Cost of 5 to 25 gallons</SectionH3>
                <GuideTable
                  caption="Cost of 5 to 25 gallons at $3.60 per gallon"
                  note="Example price of $3.60 per US gallon (1 US gallon = 3.785 L)."
                  tone="teal"
                  columns={[
                    { key: "gallons", header: "Gallons" },
                    { key: "litres", header: "Litres", align: "right" },
                    { key: "cost", header: "Cost at $3.60", align: "right" },
                  ]}
                  rows={GALLONS_COST_TABLE}
                />
              </div>

              <div>
                <SectionH3>Cost by drive time</SectionH3>
                <div className="guide-prose space-y-5">
                  <p>
                    Assumes an average speed of 60 mph (97 km/h). Slower traffic and higher speeds
                    change the result.
                  </p>
                </div>
                <GuideTable
                  caption="Cost by drive time at 60 mph, 32 MPG, and $3.60 per gallon"
                  note="Assumes steady 60 mph average speed, 32 MPG, and $3.60 per gallon."
                  tone="teal"
                  columns={[
                    { key: "time", header: "Time" },
                    { key: "distance", header: "Distance" },
                    { key: "fuel", header: "Fuel" },
                    { key: "cost", header: "Cost", align: "right" },
                  ]}
                  rows={DRIVE_TIME_TABLE}
                />
              </div>
            </div>
          </div>

          {/* Look up numbers (Teal): Budget & fuel needed */}
          <div>
            <SectionH2 id="budget-range" tone="teal">
              How much gas will I need, and how far will my money go?
            </SectionH2>

            <SectionH3>Gas needed for a trip</SectionH3>
            <div className="guide-prose space-y-5">
              <p>
                Divide the distance by your fuel economy. A 500-mile drive at 32 MPG needs{" "}
                <strong>15.6 gallons (59 litres)</strong>. The same drive at 25 MPG needs{" "}
                <strong>20 gallons (76 litres)</strong>.
              </p>
            </div>

            <SectionH3>How far will $20 of gas take you?</SectionH3>
            <div className="guide-prose space-y-5">
              <p>
                Divide your money by the fuel price to get gallons, then multiply by your MPG. At
                $3.60 a gallon and 32 MPG, $20 buys <strong>5.6 gallons</strong> and takes you about{" "}
                <strong>178 miles</strong>.
              </p>
            </div>

            <GuideTable
              caption="Distance covered by gas budget at $3.60 per gallon and 32 MPG"
              note="Assumes 32 MPG and example price of $3.60 per US gallon."
              tone="teal"
              columns={[
                { key: "budget", header: "Budget" },
                { key: "gallons", header: "Gallons", align: "right" },
                { key: "distance", header: "Distance", align: "right" },
              ]}
              rows={BUDGET_TABLE}
            />
          </div>

          {/* Look up numbers (Teal): Round trips and splitting the cost */}
          <div>
            <SectionH2 id="round-trip" tone="teal">
              Round trips and splitting the cost
            </SectionH2>

            <RoundTripSplitGraphic />

            <GuideCallout variant="warning" title="One way vs round trip">
              A map shows the distance one way. Your tank pays for the drive home too. Forgetting
              the return leg is the most common mistake in trip budgets.
            </GuideCallout>

            <div className="guide-prose space-y-5">
              <p>
                Divide the total by the number of people in the car. Three people sharing the $67.50
                round trip pay $22.50 each. Agree up front if you will also share tolls and parking.
                The calculator counts fuel only.
              </p>
            </div>
          </div>

          {/* Look up numbers (Teal): Monthly and yearly fuel cost */}
          <div>
            <SectionH2 id="annual-cost" tone="teal">
              Monthly and yearly fuel cost
            </SectionH2>
            <div className="guide-prose space-y-5">
              <p>
                A single trip matters less than what you spend over a year. For a weekly drive,
                multiply the weekly miles by 52, then divide by 12 for monthly miles.
              </p>
              <p>
                Example: 250 miles a week is about 1,083 miles a month. At 32 MPG and $3.60 a
                gallon, that costs about <strong>$121.88 a month</strong>, or{" "}
                <strong>$1,462.50 a year</strong>.
              </p>
            </div>

            <GuideTable
              caption="Yearly fuel cost at 32 MPG and $3.60 per gallon"
              note="A better MPG saves more as your yearly miles go up."
              tone="teal"
              columns={[
                { key: "miles", header: "Miles per year" },
                { key: "cost", header: "Fuel cost at 32 MPG and $3.60", align: "right" },
              ]}
              rows={ANNUAL_TABLE}
            />
          </div>

          {/* Look up numbers (Teal): Fuel cost by vehicle type */}
          <div>
            <SectionH2 id="vehicle-type" tone="teal">
              Fuel cost by vehicle type
            </SectionH2>
            <div className="guide-prose space-y-5">
              <p>
                The same 100 miles costs very different amounts in different vehicles. These are
                round example figures, not specific models. Price is $3.60 per gallon.
              </p>
            </div>

            <VehicleTypeBarsGraphic />

            <GuideTable
              caption="100-mile fuel cost by vehicle type at $3.60 per gallon"
              note="Typical class examples at $3.60 per US gallon. The formula works for petrol, diesel and hybrid vehicles."
              tone="teal"
              columns={[
                { key: "vehicle", header: "Vehicle" },
                { key: "economy", header: "Economy" },
                { key: "l100", header: "L/100km", align: "right" },
                { key: "cost100", header: "Cost (100 mi)", align: "right" },
                { key: "perMile", header: "Per mile", align: "right" },
              ]}
              rows={VEHICLE_COST_TABLE}
            />

            <GuideCallout variant="ev-note" title="Electric vehicles">
              Electric vehicles use kilowatt-hours, not gallons. For an EV, multiply kWh per 100 km
              by the electricity price, then divide by 100 to get the cost per km.
            </GuideCallout>

            <SectionH3>Fuel cost vs the full cost of driving</SectionH3>
            <div className="guide-prose space-y-5">
              <p>
                Fuel is a variable cost. It rises with every mile. Insurance, depreciation,
                registration and most maintenance behave differently, which is why fleet managers
                track them separately.
              </p>
              <p>
                Use the fuel-only figure for trip budgets, commute comparisons and cost sharing. Use
                a full cost-per-mile figure when you compare owning two vehicles. Do not set a
                fuel-only number against the IRS standard mileage rate, which covers fixed and
                variable costs on{" "}
                <a
                  href="https://www.irs.gov/tax-professionals/standard-mileage-rates"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--guide-teal)] underline underline-offset-2"
                >
                  irs.gov
                </a>
                .
              </p>
            </div>
          </div>

          {/* Look up numbers (Teal): How fuel price changes your cost */}
          <div>
            <SectionH2 id="price-impact" tone="teal">
              How fuel price changes your cost
            </SectionH2>
            <div className="guide-prose space-y-5">
              <p>
                Fuel price moves your total in a straight line. A 10% price rise adds 10% to the
                bill. Take the 300-mile drive at 32 MPG (9.375 gallons):
              </p>
            </div>

            <PriceSensitivityGraphic />

            <GuideTable
              caption="Effect of fuel price changes on a 300-mile trip at 32 MPG"
              note="The result panel shows what a 10% drop or rise in price does to your total. Check a current local price before a long drive."
              tone="teal"
              columns={[
                { key: "price", header: "Price per gallon" },
                { key: "cost", header: "Trip cost", align: "right" },
              ]}
              rows={PRICE_SENSITIVITY_TABLE}
            />
          </div>

          {/* Reality check (Rust): Why your real fuel cost can differ */}
          <div>
            <SectionH2 id="real-mpg" tone="rust">
              Why your real fuel cost can differ
            </SectionH2>
            <div className="guide-prose space-y-5">
              <p>
                Official fuel economy ratings come from standardized tests. They describe a
                repeatable test, not your commute. Your real figure moves with speed, load, weather
                and traffic. A fuel cost calculator is only as accurate as the economy number you
                enter.
              </p>
            </div>

            <SectionH3>Measure your real MPG</SectionH3>
            <ol className="my-5 space-y-3 border-l-2 border-[var(--guide-border)] pl-5 font-heading text-[16px] text-[var(--guide-ink)]">
              <li>
                <strong>1.</strong> Fill the tank and reset the trip meter.
              </li>
              <li>
                <strong>2.</strong> Drive as you normally do.
              </li>
              <li>
                <strong>3.</strong> Refill. Divide the miles driven by the gallons you added.
              </li>
              <li>
                <strong>4.</strong> Average a few tanks for a steadier number. Use this figure in
                the tool.
              </li>
            </ol>

            <SectionH3>What changes your MPG</SectionH3>
            <div className="guide-prose space-y-5">
              <p>
                The U.S. Department of Energy (fueleconomy.gov) lists these real-world effects:
              </p>
            </div>

            <MpgFactorsGraphic />

            <GuideInfographicFigure
              src="/images/infographic-mpg-factors.webp"
              alt="Infographic showing real-world factors that change fuel economy: highway speeding -15% to 40%, rooftop cargo box -2% to 17%, extra cargo weight -1% per 45 kg, engine idling 1 to 2 L/hr, and proper tyre pressure +0.6% to 3%"
              caption="Real-world fuel economy effects based on U.S. Department of Energy (fueleconomy.gov) data."
              tone="rust"
            />

            <div className="guide-prose space-y-5">
              <p>
                Correct tyre pressure improves mileage by 0.6% on average, up to 3% in some cases.
                Hills, wind, cold weather and short trips also raise fuel use.
              </p>
            </div>
          </div>

          {/* Reality check (Rust): What this calculator can't do */}
          <div>
            <SectionH2 id="limits-sources" tone="rust">
              What this calculator can’t do
            </SectionH2>
            <div className="guide-prose space-y-5">
              <p>This fuel cost calculator estimates fuel only. Know its limits:</p>
            </div>

            <ul className="my-5 space-y-2.5 font-heading text-[15px] text-[var(--guide-ink)]">
              <li className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--guide-rust)]"
                />
                <span>No live prices. The starting price is an example.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--guide-rust)]"
                />
                <span>No tolls, parking or repairs. Add those yourself.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--guide-rust)]"
                />
                <span>No electric vehicle costs (petrol, diesel and hybrid only).</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--guide-rust)]"
                />
                <span>No guarantee of real-world MPG; accuracy follows your inputs.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Lock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--guide-green)]"
                  aria-hidden="true"
                />
                <span>
                  No data is saved. The tool runs in your browser and stores nothing you enter.
                </span>
              </li>
            </ul>

            {/* Related calculators */}
            <div className="my-8 rounded-[6px] border border-[var(--guide-border)] bg-[var(--guide-chrome)] p-5">
              <h2 className="guide-heading text-[20px] font-bold text-[var(--guide-ink)]">
                Related calculators
              </h2>
              <p className="guide-prose mt-1.5 text-[16px] text-[var(--guide-muted)]">
                Need to find your vehicle&apos;s real MPG first or compare two cars side by side?
              </p>
              <ul className="mt-4 flex flex-wrap gap-5 font-heading text-[15px]">
                <li>
                  <Link
                    href="/fuel-consumption-calculator"
                    className="inline-flex min-h-[40px] items-center gap-1.5 font-semibold text-[var(--guide-violet)] underline underline-offset-2"
                  >
                    Fuel consumption calculator
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/fuel-consumption-calculator#trip-cost"
                    className="inline-flex min-h-[40px] items-center gap-1.5 font-semibold text-[var(--guide-violet)] underline underline-offset-2"
                  >
                    Trip cost calculator
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/fuel-consumption-calculator#compare-cars"
                    className="inline-flex min-h-[40px] items-center gap-1.5 font-semibold text-[var(--guide-violet)] underline underline-offset-2"
                  >
                    Compare cars
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Trust (Green): Sources and updates */}
          <div>
            <SectionH2 tone="green">Sources and updates</SectionH2>
            <div className="guide-prose space-y-5">
              <p>
                The fuel cost calculator uses the standard formula: distance ÷ fuel economy × price.
                Unit conversions use exact factors: 1 mile = 1.609344 km, 1 US gallon = 3.785411784
                litres, and 1 UK gallon = 4.54609 litres.
              </p>
              <p>
                Fuel economy data and driving tips come from{" "}
                <a
                  href="https://www.fueleconomy.gov/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--guide-green)] underline underline-offset-2"
                >
                  fueleconomy.gov
                </a>{" "}
                (U.S. Department of Energy and EPA). For US price averages, check the{" "}
                <a
                  href="https://www.eia.gov/petroleum/gasdiesel/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--guide-green)] underline underline-offset-2"
                >
                  U.S. Energy Information Administration
                </a>{" "}
                and{" "}
                <a
                  href="https://gasprices.aaa.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--guide-green)] underline underline-offset-2"
                >
                  AAA
                </a>
                . Outside the US, use your national energy or transport authority.
              </p>
              <p>
                In the US, the EPA sets test procedures and runs fueleconomy.gov with the DOE. In
                Europe and the UK, official consumption figures come from WLTP testing. Every table
                and worked example on this page comes from the formulas above, using the inputs
                stated beside each one. Last updated December 2026.
              </p>
            </div>
          </div>
        </article>

        {/* Sticky Desktop "On this page" Navigation */}
        <GuideTocDesktop items={TOC_ITEMS} />
      </div>
    </section>
  );
}
