"use client";

import * as React from "react";
import { Fuel, Gauge, Moon, Route, Scale, Sun, TrendingUp } from "lucide-react";
import {
  Accordion,
  Badge,
  Button,
  Callout,
  Card,
  Chip,
  Input,
  SegmentedControl,
  Select,
  Stat,
  Table,
  Tabs,
  Toast,
} from "@/components/ui";

export default function StyleguidePage() {
  const [theme, setTheme] = React.useState<"dark" | "light">("light");
  const [unit, setUnit] = React.useState<"l_per_100km" | "km_per_l" | "mpg_us" | "mpg_uk">(
    "l_per_100km",
  );
  const [tab, setTab] = React.useState<"consumption" | "trip" | "range" | "compare">("consumption");
  const [chipSelected, setChipSelected] = React.useState(true);
  const [distance, setDistance] = React.useState("520");
  const [currency, setCurrency] = React.useState("USD");
  const [toastMsg, setToastMsg] = React.useState<string | null>(null);

  React.useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <main className="container-app py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Design System Styleguide</h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Every UI component rendered in {theme} theme.
          </p>
        </div>
        <Button
          variant="secondary"
          onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          Switch to {theme === "dark" ? "Light" : "Dark"} Theme
        </Button>
      </div>

      <div className="grid gap-8">
        <Card>
          <h2 className="mb-4 text-xl font-bold">Buttons</h2>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary" onClick={() => setToastMsg("Primary action clicked")}>
              Primary Button
            </Button>
            <Button variant="secondary">Secondary Button</Button>
            <Button variant="ghost">Ghost Button</Button>
            <Button variant="primary" disabled>
              Disabled
            </Button>
          </div>
        </Card>

        <Card>
          <h2 className="mb-4 text-xl font-bold">Segmented Control &amp; Chips &amp; Badges</h2>
          <div className="space-y-4">
            <SegmentedControl
              ariaLabel="Main result unit"
              value={unit}
              onChange={setUnit}
              options={[
                { value: "l_per_100km", label: "L/100km" },
                { value: "km_per_l", label: "km/L" },
                { value: "mpg_us", label: "MPG (US)" },
                { value: "mpg_uk", label: "MPG (UK)" },
              ]}
            />

            <div className="flex flex-wrap items-center gap-2">
              <Chip>Free</Chip>
              <Chip>No sign-up</Chip>
              <Chip interactive selected={chipSelected} onClick={() => setChipSelected((s) => !s)}>
                Interactive Chip
              </Chip>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="good" icon={<TrendingUp className="h-3.5 w-3.5" />}>
                Good (&lt; 7 L/100km)
              </Badge>
              <Badge tone="average">Average (7–10)</Badge>
              <Badge tone="high">High (&gt; 10)</Badge>
              <Badge tone="info">Info</Badge>
              <Badge tone="primary">Primary</Badge>
              <Badge tone="neutral">Neutral</Badge>
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="mb-4 text-xl font-bold">Inputs &amp; Select</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <Input
              id="sg-distance"
              label="Distance driven"
              unitSuffix="km"
              value={distance}
              onChange={(e) => setDistance(e.target.value)}
              hint="Accepts decimals or comma decimals"
            />
            <Input
              id="sg-error"
              label="Fuel used (error state)"
              unitSuffix="L"
              defaultValue="-5"
              error="Fuel must be greater than zero."
            />
            <Select
              id="sg-currency"
              label="Currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              options={[
                { value: "USD", label: "USD ($)" },
                { value: "EUR", label: "EUR (€)" },
                { value: "GBP", label: "GBP (£)" },
                { value: "INR", label: "INR (₹)" },
                { value: "PKR", label: "PKR (Rs)" },
              ]}
            />
          </div>
        </Card>

        <Card>
          <h2 className="mb-4 text-xl font-bold">Tabs &amp; Stats</h2>
          <div className="space-y-5">
            <Tabs
              ariaLabel="Calculator modes"
              activeId={tab}
              onChange={setTab}
              items={[
                { id: "consumption", label: "Fuel Consumption", icon: <Gauge className="h-4 w-4" /> },
                { id: "trip", label: "Trip Cost", icon: <Route className="h-4 w-4" /> },
                { id: "range", label: "Fuel Range", icon: <Fuel className="h-4 w-4" /> },
                { id: "compare", label: "Compare Cars", icon: <Scale className="h-4 w-4" /> },
              ]}
            />
            <div className="grid gap-4 sm:grid-cols-4">
              <Stat value="8.00" label="L/100km" highlight />
              <Stat value="12.50" label="km/L" />
              <Stat value="29.40" label="MPG (US)" />
              <Stat value="35.31" label="MPG (UK)" />
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="mb-4 text-xl font-bold">Callouts</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <Callout variant="tip" title="Pro Tip">
              Average 2 to 3 full-tank fill-ups for the most reliable real-world economy.
            </Callout>
            <Callout variant="note" title="CO₂ Assumption">
              Estimates use 2.31 kg CO₂/L for petrol and 2.68 kg CO₂/L for diesel.
            </Callout>
            <Callout variant="warning" title="Plan Ahead">
              Refuel around 90% of your estimated maximum tank range.
            </Callout>
            <Callout variant="highlight" title="Privacy First">
              All calculations run locally in your browser. Nothing is stored or sent.
            </Callout>
          </div>
        </Card>

        <Card>
          <h2 className="mb-4 text-xl font-bold">Table &amp; Accordion</h2>
          <div className="space-y-6">
            <Table
              caption="Sample quick conversion table"
              getRowKey={(r) => String(r.l100)}
              columns={[
                { key: "l100", header: "L/100km", render: (r) => `${r.l100.toFixed(1)}` },
                { key: "kml", header: "km/L", render: (r) => `${(100 / r.l100).toFixed(2)}` },
                { key: "mpgUs", header: "MPG (US)", render: (r) => `${(235.215 / r.l100).toFixed(1)}` },
                { key: "mpgUk", header: "MPG (UK)", render: (r) => `${(282.481 / r.l100).toFixed(1)}` },
              ]}
              rows={[{ l100: 5 }, { l100: 8 }, { l100: 10 }, { l100: 12 }]}
            />

            <Accordion
              defaultOpenId="q1"
              items={[
                {
                  id: "q1",
                  topic: "Formula",
                  question: "How do I calculate L/100km?",
                  answer: "Divide litres used by kilometres driven, then multiply by 100.",
                },
                {
                  id: "q2",
                  topic: "Units",
                  question: "Why is lower better in L/100km?",
                  answer:
                    "L/100km measures fuel consumed per fixed distance, whereas MPG and km/L measure distance per fixed unit of fuel.",
                },
              ]}
            />
          </div>
        </Card>
      </div>

      <Toast message={toastMsg} onDismiss={() => setToastMsg(null)} />
    </main>
  );
}
