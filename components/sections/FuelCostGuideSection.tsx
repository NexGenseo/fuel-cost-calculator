import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Clock,
  DollarSign,
  Fuel,
  Gauge,
  Lock,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { Badge, Callout, Card, Chip, Reveal, Stat, Table } from "@/components/ui";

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
  { distance: "1,000 miles (1,609 km)", fuel: "31.3 gal", cost: "$112.50" },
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
  { price: "$3.60", cost: "$33.75" },
  { price: "$3.96 (10% higher)", cost: "$37.13" },
  { price: "$4.00", cost: "$37.50" },
] as const;

const TOC_ITEMS = [
  { id: "how-it-works", label: "How it works" },
  { id: "formula", label: "Fuel cost formula" },
  { id: "units", label: "Fuel economy units" },
  { id: "modes", label: "Three calculator modes" },
  { id: "distance-tables", label: "Gas cost by distance" },
  { id: "budget-range", label: "Budget & fuel needed" },
  { id: "round-trip", label: "Round trips & splitting" },
  { id: "annual-cost", label: "Monthly & yearly cost" },
  { id: "vehicle-type", label: "Cost by vehicle type" },
  { id: "price-impact", label: "Price changes" },
  { id: "real-mpg", label: "Real-world MPG" },
  { id: "limits-sources", label: "Limits & sources" },
] as const;

export function FuelCostGuideSection() {
  return (
    <section id="guide" className="border-t border-[var(--line)] bg-[var(--surface)] py-14 sm:py-16">
      <div className="container-app grid gap-10 lg:grid-cols-[minmax(0,760px)_280px] lg:justify-between lg:gap-12">
        {/* Main Editorial Column */}
        <div className="min-w-0 space-y-14">
          {/* Intro + Visual 32 MPG vs 16 MPG Hook */}
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="primary">Guide &amp; Reference</Badge>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                  Updated December 2026
                </span>
              </div>
              <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)] sm:text-3xl">
                Fuel Cost Calculator: See What Any Drive Costs
              </h2>
            </div>

            {/* Visual 1,000-mile comparison cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              <Card interactive className="border-s-4 border-s-[var(--good)] bg-[var(--paper)]/60">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                    32 MPG Car · 1,000 mi
                  </span>
                  <Badge tone="good">2x farther per gal</Badge>
                </div>
                <div className="tabular-nums mt-2 text-3xl font-extrabold text-[var(--ink)]">
                  $112.50
                </div>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  Example gas price at $3.60 per gallon
                </p>
              </Card>

              <Card interactive className="border-s-4 border-s-[var(--high)] bg-[var(--paper)]/60">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                    16 MPG Truck · 1,000 mi
                  </span>
                  <Badge tone="high">Double the bill</Badge>
                </div>
                <div className="tabular-nums mt-2 text-3xl font-extrabold text-[var(--ink)]">
                  $225.00
                </div>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  Example gas price at $3.60 per gallon
                </p>
              </Card>
            </div>

            <div className="space-y-3 text-[var(--ink-2)]">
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

            {/* Trust & Example Price Strip */}
            <div className="grid gap-3 sm:grid-cols-2">
              <Callout variant="tip" title="Your data stays with you">
                This tool runs in your browser. Nothing you enter is sent or stored, and the page
                loads over HTTPS.
              </Callout>
              <Callout variant="note" title="Prices are examples">
                The fuel price field starts with an example price. Replace it with the price you
                pay at the pump.
              </Callout>
            </div>

            {/* Mobile Quick Jump Strip */}
            <nav
              aria-label="Guide sections"
              className="flex gap-2 overflow-x-auto pb-1 touch-pan-x lg:hidden"
            >
              {TOC_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="shrink-0 rounded-[var(--r-pill)] border border-[var(--line)] bg-[var(--paper)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-2)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* 01: How the fuel cost calculator works (H2) + Formula/Examples/Units as H3 */}
          <Reveal>
            <div id="how-it-works" className="scroll-mt-24 space-y-6 border-t border-[var(--line)] pt-10">
              <div className="space-y-4">
                <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)]">
                  How the fuel cost calculator works
                </h2>
                <Callout variant="highlight" title="Quick answer">
                  <span className="font-mono font-bold text-[var(--ink)]">
                    fuel cost = distance ÷ fuel economy × fuel price
                  </span>
                  . A 300-mile drive at 32 MPG, with gas at $3.60 a gallon, uses 9.4 gallons and
                  costs <strong className="text-[var(--ink)]">$33.75</strong>.
                </Callout>
                <p className="text-[var(--ink-2)]">
                  The calculator does this math for you. It also shows your cost per mile or km,
                  one-way and round-trip cost, and cost per person.
                </p>
              </div>

              <div id="formula" className="scroll-mt-24 space-y-5 pt-4">
                <div className="space-y-2">
                  <h3 className="font-heading text-xl font-bold text-[var(--ink)]">
                    The fuel cost formula
                  </h3>
                  <p className="text-[var(--ink-2)]">
                    Fuel cost is the money you spend on the fuel a drive uses. Two steps give you
                    the number:
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Card className="border-0 bg-[var(--paper)]/70 shadow-none">
                    <div className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                      Step 1 · Fuel needed
                    </div>
                    <p className="font-mono mt-2 text-sm font-bold text-[var(--ink)]">
                      Fuel used = distance ÷ fuel economy (in MPG)
                    </p>
                  </Card>
                  <Card className="border-0 bg-[var(--paper)]/70 shadow-none">
                    <div className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                      Step 2 · Total cost
                    </div>
                    <p className="font-mono mt-2 text-sm font-bold text-[var(--ink)]">
                      Fuel cost = fuel used × price per gallon
                    </p>
                  </Card>
                </div>

                <Callout variant="note" title="Metric formula (L/100km)">
                  In metric units,{" "}
                  <span className="font-mono font-semibold text-[var(--ink)]">
                    litres used = distance in km × L/100km ÷ 100
                  </span>
                  . Then multiply the litres by the price per litre.
                </Callout>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Card className="border-0 bg-[var(--paper)]/70 shadow-none">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <h4 className="font-heading text-lg font-bold text-[var(--ink)]">
                        Worked example in miles
                      </h4>
                      <Badge tone="info">Miles / MPG</Badge>
                    </div>
                    <p className="text-sm text-[var(--ink-2)]">
                      You drive 300 miles in a car that gets 32 MPG. Gas costs $3.60 a gallon.
                    </p>
                    <div className="mt-4 space-y-2 border-t border-[var(--line)] pt-3 text-sm">
                      <div className="flex justify-between gap-2">
                        <span className="text-[var(--muted)]">Fuel used</span>
                        <span className="font-mono font-semibold text-[var(--ink)]">
                          300 ÷ 32 = 9.375 gallons
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-[var(--muted)]">Fuel cost</span>
                        <span className="font-mono font-bold text-[var(--accent)]">
                          9.375 × $3.60 = $33.75
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-[var(--muted)]">Cost per mile</span>
                        <span className="font-mono font-semibold text-[var(--ink)]">
                          $33.75 ÷ 300 = $0.1125
                        </span>
                      </div>
                    </div>
                    <p className="mt-2 text-xs text-[var(--muted)]">About 11 cents per mile.</p>
                  </Card>

                  <Card className="border-0 bg-[var(--paper)]/70 shadow-none">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <h4 className="font-heading text-lg font-bold text-[var(--ink)]">
                        Worked example in kilometres
                      </h4>
                      <Badge tone="primary">km / L/100km</Badge>
                    </div>
                    <p className="text-sm text-[var(--ink-2)]">
                      You drive 480 km in a car that uses 7.4 L/100km. Fuel costs 1.80 per litre.
                      The currency does not change the math.
                    </p>
                    <div className="mt-4 space-y-2 border-t border-[var(--line)] pt-3 text-sm">
                      <div className="flex justify-between gap-2">
                        <span className="text-[var(--muted)]">Fuel used</span>
                        <span className="font-mono font-semibold text-[var(--ink)]">
                          480 × 7.4 ÷ 100 = 35.52 litres
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-[var(--muted)]">Fuel cost</span>
                        <span className="font-mono font-bold text-[var(--accent)]">
                          35.52 × 1.80 = 63.94
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-[var(--muted)]">Cost per km</span>
                        <span className="font-mono font-semibold text-[var(--ink)]">
                          63.94 ÷ 480 = 0.1332
                        </span>
                      </div>
                    </div>
                  </Card>
                </div>

                <div className="space-y-3 pt-2">
                  <h3 className="font-heading text-xl font-bold text-[var(--ink)]">
                    Cost per mile and cost per km
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Stat
                      value="$0.1125"
                      label="Cost per mile ($3.60 ÷ 32 MPG)"
                      hint="Price per gallon divided by your MPG"
                      highlight
                    />
                    <Stat
                      value="0.1332"
                      label="Cost per km (1.80 × 7.4 ÷ 100)"
                      hint="Price per litre × L/100km ÷ 100"
                    />
                  </div>
                  <p className="text-sm text-[var(--muted)]">
                    This number covers fuel only. Insurance, tyres and repairs come on top.
                  </p>
                </div>
              </div>

              <div id="units" className="scroll-mt-24 space-y-5 pt-4">
                <div className="space-y-2">
                  <h3 className="font-heading text-xl font-bold text-[var(--ink)]">
                    Fuel economy units explained
                  </h3>
                  <p className="text-[var(--ink-2)]">
                    Fuel economy measures how far a vehicle travels on a set amount of fuel, or how
                    much fuel it burns over a set distance. Four units are common:
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <Card interactive padded={false} className="border-0 bg-[var(--paper)]/70 p-4 shadow-none">
                    <div className="flex items-center justify-between gap-2">
                      <strong className="font-mono text-sm text-[var(--ink)]">MPG (US)</strong>
                      <Badge tone="good">Higher is better</Badge>
                    </div>
                    <p className="mt-1 text-xs text-[var(--muted)]">Miles per US gallon (3.785 L).</p>
                  </Card>
                  <Card interactive padded={false} className="border-0 bg-[var(--paper)]/70 p-4 shadow-none">
                    <div className="flex items-center justify-between gap-2">
                      <strong className="font-mono text-sm text-[var(--ink)]">MPG (UK)</strong>
                      <Badge tone="good">Higher is better</Badge>
                    </div>
                    <p className="mt-1 text-xs text-[var(--muted)]">Miles per UK gallon (4.546 L).</p>
                  </Card>
                  <Card interactive padded={false} className="border-0 bg-[var(--paper)]/70 p-4 shadow-none">
                    <div className="flex items-center justify-between gap-2">
                      <strong className="font-mono text-sm text-[var(--ink)]">L/100km</strong>
                      <Badge tone="info">Lower is better</Badge>
                    </div>
                    <p className="mt-1 text-xs text-[var(--muted)]">Litres burned per 100 km.</p>
                  </Card>
                  <Card interactive padded={false} className="border-0 bg-[var(--paper)]/70 p-4 shadow-none">
                    <div className="flex items-center justify-between gap-2">
                      <strong className="font-mono text-sm text-[var(--ink)]">km/L</strong>
                      <Badge tone="good">Higher is better</Badge>
                    </div>
                    <p className="mt-1 text-xs text-[var(--muted)]">Kilometres per litre.</p>
                  </Card>
                </div>

                <Table
                  caption="Common fuel economy unit conversions"
                  getRowKey={(r) => r.l100}
                  columns={[
                    { key: "l100", header: "L/100km", render: (r) => r.l100 },
                    { key: "mpgUs", header: "MPG (US)", render: (r) => r.mpgUs },
                    { key: "mpgUk", header: "MPG (UK)", render: (r) => r.mpgUk },
                    { key: "kml", header: "km/L", render: (r) => r.kml },
                  ]}
                  rows={UNITS_TABLE}
                />

                <Callout variant="note" title="Why UK MPG looks higher than US MPG">
                  A UK gallon (4.546 litres) is bigger than a US gallon (3.785 litres). The same car
                  shows a higher UK MPG number. A car at 30 US MPG is about 36 UK MPG. To convert,
                  divide 235.2 by the L/100km figure to get US MPG.
                </Callout>
              </div>
            </div>
          </Reveal>

          {/* 04: Three ways to use the calculator */}
          <Reveal>
            <div id="modes" className="scroll-mt-24 space-y-5 border-t border-[var(--line)] pt-10">
            <div className="space-y-2">
              <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)]">
                Three ways to use the calculator
              </h2>
              <p className="text-[var(--ink-2)]">
                The fuel cost calculator has three modes. Pick the one that matches your question.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <Card interactive className="border-t-4 border-t-[var(--accent)]">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                  <Calculator className="h-4 w-4" aria-hidden="true" />
                  Mode 1
                </div>
                <h3 className="mt-2 font-heading text-base font-bold text-[var(--ink)]">
                  Drive cost
                </h3>
                <p className="mt-1.5 text-sm text-[var(--ink-2)]">
                  Enter distance, fuel economy and fuel price. You get the total cost, fuel used,
                  cost per mile or km, and the one-way and round-trip cost. Add the number of people
                  to split the bill.
                </p>
              </Card>

              <Card interactive className="border-t-4 border-t-[var(--secondary)]">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--secondary)]">
                  <DollarSign className="h-4 w-4" aria-hidden="true" />
                  Mode 2
                </div>
                <h3 className="mt-2 font-heading text-base font-bold text-[var(--ink)]">
                  Gas budget
                </h3>
                <p className="mt-1.5 text-sm text-[var(--ink-2)]">
                  Start with what you want to spend. The tool shows how far that money takes you at
                  your fuel economy and price.
                </p>
              </Card>

              <Card interactive className="border-t-4 border-t-[var(--ink)]">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--ink)]">
                  <Fuel className="h-4 w-4" aria-hidden="true" />
                  Mode 3
                </div>
                <h3 className="mt-2 font-heading text-base font-bold text-[var(--ink)]">
                  Fill-up cost
                </h3>
                <p className="mt-1.5 text-sm text-[var(--ink-2)]">
                  See what a tank of fuel costs at the price you enter.
                </p>
              </Card>
            </div>

            <Card className="bg-[var(--paper)]/50">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <h3 className="font-heading text-base font-bold text-[var(--ink)]">
                    Vehicle presets
                  </h3>
                  <p className="text-sm text-[var(--ink-2)]">
                    Tap Compact, Sedan, SUV, Pickup or Hybrid to load a typical fuel economy. These
                    are starting points. Edit the number to match your own vehicle.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <Chip>Compact</Chip>
                  <Chip>Sedan</Chip>
                  <Chip>SUV</Chip>
                  <Chip>Pickup</Chip>
                  <Chip>Hybrid</Chip>
                </div>
              </div>
                <p className="mt-3 border-t border-[var(--line)] pt-2.5 text-xs text-[var(--muted)]">
                  When you finish, copy the link, copy a summary, or print the result as a PDF.
                </p>
              </Card>
            </div>
          </Reveal>

          {/* 05: Gas cost by distance */}
          <Reveal>
            <div id="distance-tables" className="scroll-mt-24 space-y-6 border-t border-[var(--line)] pt-10">
            <div className="space-y-2">
              <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)]">
                Gas cost by distance
              </h2>
              <p className="text-[var(--ink-2)]">
                The tables below use 32 MPG (about 7.4 L/100km) and an example price of $3.60 per
                gallon. Your numbers will differ. Enter your own fuel economy and price in the tool
                for an exact result.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-heading text-xl font-bold text-[var(--ink)]">
                Cost for 30 to 2,000 miles
              </h3>
              <Table
                caption="Cost for 30 to 2,000 miles at 32 MPG and $3.60 per gallon"
                getRowKey={(r) => r.distance}
                columns={[
                  { key: "distance", header: "Distance", render: (r) => r.distance },
                  { key: "fuel", header: "Fuel used", render: (r) => r.fuel },
                  { key: "cost", header: "Cost", align: "end", render: (r) => r.cost },
                ]}
                rows={DISTANCE_COST_TABLE}
              />
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              <div className="space-y-3">
                <h3 className="font-heading text-xl font-bold text-[var(--ink)]">
                  Cost of 5 to 25 gallons
                </h3>
                <Table
                  caption="Cost of 5 to 25 gallons at $3.60 per gallon"
                  getRowKey={(r) => r.gallons}
                  columns={[
                    { key: "gallons", header: "Gallons", render: (r) => r.gallons },
                    { key: "litres", header: "Litres", render: (r) => r.litres },
                    { key: "cost", header: "Cost at $3.60", align: "end", render: (r) => r.cost },
                  ]}
                  rows={GALLONS_COST_TABLE}
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-heading text-xl font-bold text-[var(--ink)]">
                    Cost by drive time
                  </h3>
                  <Badge tone="neutral" icon={<Clock className="h-3 w-3" aria-hidden="true" />}>
                    60 mph avg
                  </Badge>
                </div>
                <p className="text-xs text-[var(--muted)]">
                  Assumes an average speed of 60 mph (97 km/h). Slower traffic and higher speeds
                  change the result.
                </p>
                <Table
                  caption="Cost by drive time at 60 mph, 32 MPG, and $3.60 per gallon"
                  getRowKey={(r) => r.time}
                  columns={[
                    { key: "time", header: "Time", render: (r) => r.time },
                    { key: "distance", header: "Distance", render: (r) => r.distance },
                    { key: "fuel", header: "Fuel", render: (r) => r.fuel },
                    { key: "cost", header: "Cost", align: "end", render: (r) => r.cost },
                  ]}
                  rows={DRIVE_TIME_TABLE}
                />
              </div>
            </div>
            </div>
          </Reveal>

          {/* 06: How much gas will I need, and how far will my money go? */}
          <Reveal>
            <div id="budget-range" className="scroll-mt-24 space-y-5 border-t border-[var(--line)] pt-10">
            <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)]">
              How much gas will I need, and how far will my money go?
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <Card className="bg-[var(--paper)]/50">
                <h3 className="font-heading text-lg font-bold text-[var(--ink)]">
                  Gas needed for a trip
                </h3>
                <p className="mt-1.5 text-sm text-[var(--ink-2)]">
                  Divide the distance by your fuel economy. A 500-mile drive at 32 MPG needs{" "}
                  <strong>15.6 gallons (59 litres)</strong>. The same drive at 25 MPG needs{" "}
                  <strong>20 gallons (76 litres)</strong>.
                </p>
              </Card>
              <Card className="bg-[var(--paper)]/50">
                <h3 className="font-heading text-lg font-bold text-[var(--ink)]">
                  How far will $20 of gas take you?
                </h3>
                <p className="mt-1.5 text-sm text-[var(--ink-2)]">
                  Divide your money by the fuel price to get gallons, then multiply by your MPG. At
                  $3.60 a gallon and 32 MPG, $20 buys <strong>5.6 gallons</strong> and takes you
                  about <strong>178 miles</strong>.
                </p>
              </Card>
            </div>

            <Table
              caption="Distance covered by gas budget at $3.60 per gallon and 32 MPG"
              getRowKey={(r) => r.budget}
              columns={[
                { key: "budget", header: "Budget", render: (r) => r.budget },
                { key: "gallons", header: "Gallons", render: (r) => r.gallons },
                { key: "distance", header: "Distance", align: "end", render: (r) => r.distance },
              ]}
              rows={BUDGET_TABLE}
            />
            </div>
          </Reveal>

          {/* 07: Round trips and splitting the cost */}
          <Reveal>
            <div id="round-trip" className="scroll-mt-24 space-y-5 border-t border-[var(--line)] pt-10">
            <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)]">
              Round trips and splitting the cost
            </h2>

            <div className="grid gap-4 sm:grid-cols-3">
              <Stat value="$33.75" label="One way (300 mi)" hint="Map distance only" />
              <Stat
                value="$67.50"
                label="Round trip (600 mi)"
                hint="Includes drive home"
                highlight
              />
              <Stat
                value="$22.50"
                label="Each (3 passengers)"
                hint="Fuel split evenly"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Callout variant="warning" title="One way vs round trip">
                A map shows the distance one way. Your tank pays for the drive home too. Forgetting
                the return leg is the most common mistake in trip budgets.
              </Callout>
              <Callout variant="note" title="Splitting gas money">
                Divide the total by the number of people in the car. Agree up front if you will also
                share tolls and parking. The calculator counts fuel only.
              </Callout>
            </div>
            </div>
          </Reveal>

          {/* 08: Monthly and yearly fuel cost */}
          <Reveal>
            <div id="annual-cost" className="scroll-mt-24 space-y-5 border-t border-[var(--line)] pt-10">
            <div className="space-y-2">
              <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)]">
                Monthly and yearly fuel cost
              </h2>
              <p className="text-[var(--ink-2)]">
                A single trip matters less than what you spend over a year. For a weekly drive,
                multiply the weekly miles by 52, then divide by 12 for monthly miles.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <Stat value="1,083 mi" label="Monthly (250 mi/wk)" />
              <Stat value="$121.88" label="Estimated monthly" hint="At 32 MPG & $3.60/gal" />
              <Stat value="$1,462.50" label="Estimated yearly" highlight />
            </div>

            <Table
              caption="Yearly fuel cost at 32 MPG and $3.60 per gallon"
              getRowKey={(r) => r.miles}
              columns={[
                { key: "miles", header: "Miles per year", render: (r) => r.miles },
                {
                  key: "cost",
                  header: "Fuel cost at 32 MPG and $3.60",
                  align: "end",
                  render: (r) => r.cost,
                },
              ]}
              rows={ANNUAL_TABLE}
            />
            <p className="text-sm text-[var(--muted)]">
              A better MPG saves more as your yearly miles go up.
            </p>
            </div>
          </Reveal>

          {/* 09: Fuel cost by vehicle type & Full cost of driving */}
          <Reveal>
            <div id="vehicle-type" className="scroll-mt-24 space-y-6 border-t border-[var(--line)] pt-10">
            <div className="space-y-2">
              <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)]">
                Fuel cost by vehicle type
              </h2>
              <p className="text-[var(--ink-2)]">
                The same 100 miles costs very different amounts in different vehicles. These are
                round example figures, not specific models. Price is $3.60 per gallon.
              </p>
            </div>

            <Table
              caption="100-mile fuel cost by vehicle type at $3.60 per gallon"
              getRowKey={(r) => r.vehicle}
              columns={[
                { key: "vehicle", header: "Vehicle", render: (r) => r.vehicle },
                { key: "economy", header: "Economy", render: (r) => r.economy },
                { key: "l100", header: "L/100km", render: (r) => r.l100 },
                { key: "cost100", header: "Cost (100 mi)", align: "end", render: (r) => r.cost100 },
                { key: "perMile", header: "Per mile", align: "end", render: (r) => r.perMile },
              ]}
              rows={VEHICLE_COST_TABLE}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <Callout variant="tip" title="Petrol, diesel & hybrid">
                The formula works for petrol, diesel and hybrid vehicles. It only needs your fuel
                economy and fuel price.
              </Callout>
              <Callout variant="note" title="Electric vehicles">
                Electric vehicles use kilowatt-hours, not gallons. For an EV, multiply kWh per 100
                km by the electricity price, then divide by 100 to get the cost per km.
              </Callout>
            </div>

            <Card className="bg-[var(--paper)]/50 space-y-2">
              <h3 className="font-heading text-lg font-bold text-[var(--ink)]">
                Fuel cost vs the full cost of driving
              </h3>
              <p className="text-sm text-[var(--ink-2)]">
                Fuel is a variable cost. It rises with every mile. Insurance, depreciation,
                registration and most maintenance behave differently, which is why fleet managers
                track them separately.
              </p>
              <p className="text-sm text-[var(--ink-2)]">
                Use the fuel-only figure for trip budgets, commute comparisons and cost sharing. Use
                a full cost-per-mile figure when you compare owning two vehicles. Do not set a
                fuel-only number against the IRS standard mileage rate, which covers fixed and
                variable costs on{" "}
                <a
                  href="https://www.irs.gov/tax-professionals/standard-mileage-rates"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--accent)] underline"
                >
                  irs.gov
                </a>
                .
              </p>
            </Card>
            </div>
          </Reveal>

          {/* 10: How fuel price changes your cost */}
          <Reveal>
            <div id="price-impact" className="scroll-mt-24 space-y-4 border-t border-[var(--line)] pt-10">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)]">
                How fuel price changes your cost
              </h2>
              <Badge tone="info" icon={<TrendingUp className="h-3 w-3" aria-hidden="true" />}>
                Linear impact
              </Badge>
            </div>
            <p className="text-[var(--ink-2)]">
              Fuel price moves your total in a straight line. A 10% price rise adds 10% to the
              bill. Take the 300-mile drive at 32 MPG (9.375 gallons):
            </p>
            <Table
              caption="Effect of fuel price changes on a 300-mile trip at 32 MPG"
              getRowKey={(r) => r.price}
              columns={[
                { key: "price", header: "Price per gallon", render: (r) => r.price },
                { key: "cost", header: "Trip cost", align: "end", render: (r) => r.cost },
              ]}
              rows={PRICE_SENSITIVITY_TABLE}
            />
            <p className="text-sm text-[var(--muted)]">
              The result panel shows what a 10% drop or rise in price does to your total. Check a
              current local price before a long drive.
            </p>
            </div>
          </Reveal>

          {/* 11: Why your real fuel cost can differ + 4-Step Measure + DOE Effects */}
          <Reveal>
            <div id="real-mpg" className="scroll-mt-24 space-y-6 border-t border-[var(--line)] pt-10">
            <div className="space-y-2">
              <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)]">
                Why your real fuel cost can differ
              </h2>
              <p className="text-[var(--ink-2)]">
                Official fuel economy ratings come from standardized tests. They describe a
                repeatable test, not your commute. Your real figure moves with speed, load, weather
                and traffic. A fuel cost calculator is only as accurate as the economy number you
                enter.
              </p>
            </div>

            {/* 4-Step Connected Timeline (DESIGN.md §5.15) */}
            <Card className="bg-[var(--paper)]/50">
              <h3 className="mb-4 font-heading text-lg font-bold text-[var(--ink)]">
                Measure your real MPG
              </h3>
              <ol className="relative ms-4 space-y-5 border-s-2 border-[var(--line)] ps-6">
                <li className="relative">
                  <span className="font-mono absolute -start-[37px] flex h-7 w-7 items-center justify-center rounded-full bg-[var(--accent)] text-xs font-bold text-[var(--accent-ink)]">
                    1
                  </span>
                  <div className="font-semibold text-[var(--ink)]">
                    Fill the tank and reset the trip meter.
                  </div>
                </li>
                <li className="relative">
                  <span className="font-mono absolute -start-[37px] flex h-7 w-7 items-center justify-center rounded-full bg-[var(--accent)] text-xs font-bold text-[var(--accent-ink)]">
                    2
                  </span>
                  <div className="font-semibold text-[var(--ink)]">Drive as you normally do.</div>
                </li>
                <li className="relative">
                  <span className="font-mono absolute -start-[37px] flex h-7 w-7 items-center justify-center rounded-full bg-[var(--accent)] text-xs font-bold text-[var(--accent-ink)]">
                    3
                  </span>
                  <div className="font-semibold text-[var(--ink)]">
                    Refill. Divide the miles driven by the gallons you added.
                  </div>
                </li>
                <li className="relative">
                  <span className="font-mono absolute -start-[37px] flex h-7 w-7 items-center justify-center rounded-full bg-[var(--secondary)] text-xs font-bold text-[#FFFFFF]">
                    4
                  </span>
                  <div className="font-semibold text-[var(--ink)]">
                    Average a few tanks for a steadier number. Use this figure in the tool.
                  </div>
                </li>
              </ol>
            </Card>

            <div className="space-y-3">
              <h3 className="font-heading text-xl font-bold text-[var(--ink)]">
                What changes your MPG
              </h3>
              <p className="text-sm text-[var(--muted)]">
                The U.S. Department of Energy (fueleconomy.gov) lists these effects:
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <Card interactive padded={false} className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <strong className="text-sm text-[var(--ink)]">Speeding &amp; hard braking</strong>
                    <Badge tone="high">-15% to 40%</Badge>
                  </div>
                  <p className="mt-1 text-xs text-[var(--muted)]">
                    Roughly 15% to 30% at highway speeds and 10% to 40% in stop-and-go traffic.
                  </p>
                </Card>

                <Card interactive padded={false} className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <strong className="text-sm text-[var(--ink)]">Roof boxes</strong>
                    <Badge tone="average">-2% to 17%</Badge>
                  </div>
                  <p className="mt-1 text-xs text-[var(--muted)]">
                    2% to 8% in the city and 6% to 17% on the highway.
                  </p>
                </Card>

                <Card interactive padded={false} className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <strong className="text-sm text-[var(--ink)]">Extra weight</strong>
                    <Badge tone="average">~1% per 100 lb</Badge>
                  </div>
                  <p className="mt-1 text-xs text-[var(--muted)]">
                    An extra 100 pounds can lower MPG by about 1%.
                  </p>
                </Card>

                <Card interactive padded={false} className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <strong className="text-sm text-[var(--ink)]">Idling</strong>
                    <Badge tone="average">0.25–0.5 gal/hr</Badge>
                  </div>
                  <p className="mt-1 text-xs text-[var(--muted)]">
                    An idling engine burns about a quarter to a half gallon an hour.
                  </p>
                </Card>

                <Card padded={false} className="p-4 sm:col-span-2">
                  <div className="flex items-center justify-between gap-2">
                    <strong className="text-sm text-[var(--ink)]">Tyre pressure &amp; weather</strong>
                    <Badge tone="good">+0.6% to 3%</Badge>
                  </div>
                  <p className="mt-1 text-xs text-[var(--muted)]">
                    Correct pressure improves mileage by 0.6% on average, up to 3% in some cases.
                    Hills, wind, cold weather and short trips also raise fuel use.
                  </p>
                </Card>
              </div>
            </div>
            </div>
          </Reveal>

          {/* 12: Limits (real H2), Related Calculators, Sources & Oversight */}
          <Reveal>
            <div id="limits-sources" className="scroll-mt-24 space-y-6 border-t border-[var(--line)] pt-10">
            <div className="space-y-3 rounded-[var(--r-panel)] bg-[var(--paper)]/70 p-5">
              <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)]">
                What this calculator can’t do
              </h2>
              <p className="text-sm text-[var(--ink-2)]">
                This fuel cost calculator estimates fuel only. Know its limits:
              </p>
              <ul className="grid gap-2 text-sm text-[var(--ink-2)] sm:grid-cols-2">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--average)]" />
                  No live prices. The starting price is an example.
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--average)]" />
                  No tolls, parking or repairs. Add those yourself.
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--average)]" />
                  No electric vehicle costs (petrol, diesel &amp; hybrid only).
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--average)]" />
                  No guarantee of real-world MPG; accuracy follows your inputs.
                </li>
                <li className="flex items-start gap-2 sm:col-span-2">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--secondary)]" aria-hidden="true" />
                  No data is saved. The tool runs in your browser and stores nothing you enter.
                </li>
              </ul>
            </div>

            <div className="space-y-3 rounded-[var(--r-panel)] bg-[var(--paper)]/70 p-5">
              <h2 className="font-heading text-xl font-bold text-[var(--ink)]">
                Related calculators
              </h2>
              <p className="text-sm text-[var(--ink-2)]">
                Need to find your vehicle&apos;s real MPG first or compare two cars side by side?
              </p>
              <ul className="flex flex-wrap gap-4 text-sm">
                <li>
                  <Link
                    href="/fuel-consumption-calculator"
                    className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent)] underline underline-offset-2 hover:text-[var(--accent-hover)]"
                  >
                    Fuel consumption calculator
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/fuel-consumption-calculator#trip-cost"
                    className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent)] underline underline-offset-2 hover:text-[var(--accent-hover)]"
                  >
                    Trip cost calculator
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/fuel-consumption-calculator#compare-cars"
                    className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent)] underline underline-offset-2 hover:text-[var(--accent-hover)]"
                  >
                    Compare cars
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)]">
                Sources and updates
              </h2>
              <p className="text-[var(--ink-2)]">
                The fuel cost calculator uses the standard formula: distance ÷ fuel economy × price.
                Unit conversions use exact factors: 1 mile = 1.609344 km, 1 US gallon = 3.785411784
                litres, and 1 UK gallon = 4.54609 litres.
              </p>
              <p className="text-[var(--ink-2)]">
                Fuel economy data and driving tips come from{" "}
                <a
                  href="https://www.fueleconomy.gov/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--accent)] underline"
                >
                  fueleconomy.gov
                </a>{" "}
                (U.S. Department of Energy and EPA). For US price averages, check the{" "}
                <a
                  href="https://www.eia.gov/petroleum/gasdiesel/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--accent)] underline"
                >
                  U.S. Energy Information Administration
                </a>{" "}
                and{" "}
                <a
                  href="https://gasprices.aaa.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--accent)] underline"
                >
                  AAA
                </a>
                . Outside the US, use your national energy or transport authority.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <Card interactive padded={false} className="p-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    Who oversees data
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink-2)]">
                    In the US, the EPA sets test procedures and runs fueleconomy.gov with the DOE.
                    The EIA publishes retail fuel prices, and AAA publishes daily averages. In
                    Europe and the UK, official consumption figures come from WLTP testing.
                  </p>
                </Card>

                <Card interactive padded={false} className="p-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--secondary)]">
                    <Gauge className="h-4 w-4" aria-hidden="true" />
                    How examples are calculated
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink-2)]">
                    Every table and worked example on this page comes from the formulas above,
                    using the inputs stated beside each one. Enter your own numbers in the tool for
                    an exact result. Last updated December 2026.
                  </p>
                </Card>
              </div>
            </div>
            </div>
          </Reveal>
        </div>

        {/* Sticky Desktop "On this page" Navigation */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-4">
            <nav
              aria-label="On this page"
              className="rounded-[var(--r-panel)] border border-[var(--line)] bg-[var(--paper)]/60 p-5"
            >
              <div className="font-mono mb-3 text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                On this page
              </div>
              <ul className="space-y-2 text-sm">
                {TOC_ITEMS.map((item, idx) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="flex items-baseline gap-2 text-[var(--ink-2)] transition hover:text-[var(--accent)]"
                    >
                      <span className="font-mono text-[11px] text-[var(--muted)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <a
              href="#calculator"
              className="flex items-center justify-between rounded-[var(--r-panel)] bg-[var(--accent)] px-4 py-3 text-sm font-bold text-[var(--accent-ink)] shadow-[var(--shadow-pop)] transition hover:bg-[var(--accent-hover)]"
            >
              <span>Back to Calculator</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
