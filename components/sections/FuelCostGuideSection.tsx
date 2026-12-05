import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  VEHICLE_PRESETS,
  calculateDriveCost,
  calculateGasBudget,
  getPresetEconomy,
} from "@/lib/calc";
import { SITE_CONFIG } from "@/lib/seo/site";
import { Callout, Card, Table } from "@/components/ui";

const EXAMPLE_PRICE = 3.95; // Example price per US gallon
const EXAMPLE_MPG = 30;

export function FuelCostGuideSection() {
  const tripRows = [100, 450, 1200].map((miles) => {
    const res = calculateDriveCost({
      distance: miles,
      distanceUnit: "mi",
      roundTrip: false,
      economy: EXAMPLE_MPG,
      economyUnit: "mpg_us",
      price: EXAMPLE_PRICE,
      priceUnit: "gal_us",
    });
    return {
      miles,
      fuel: res.oneWayFuelInPriceUnit,
      oneWay: res.oneWayCost,
      roundTrip: res.roundTripCost,
    };
  });

  const vehicleRows = VEHICLE_PRESETS.map((preset) => {
    const mpg = getPresetEconomy(preset.id, "mpg_us");
    const res = calculateDriveCost({
      distance: 100,
      distanceUnit: "mi",
      roundTrip: false,
      economy: mpg,
      economyUnit: "mpg_us",
      price: EXAMPLE_PRICE,
      priceUnit: "gal_us",
    });
    return {
      label: preset.label,
      mpg,
      fuel: res.oneWayFuelInPriceUnit,
      cost: res.oneWayCost,
    };
  });

  const budgetRows = [10, 20, 30, 50, 100].map((budget) => {
    const res = calculateGasBudget({
      budget,
      price: EXAMPLE_PRICE,
      priceUnit: "gal_us",
      economy: EXAMPLE_MPG,
      economyUnit: "mpg_us",
    });
    return {
      budget,
      gallons: res.fuelBoughtInPriceUnit,
      miles: res.distanceMiles,
      km: res.distanceKm,
    };
  });

  const annualRows = [5000, 10000, 15000, 20000].map((milesPerYear) => {
    const res = calculateDriveCost({
      distance: milesPerYear,
      distanceUnit: "mi",
      roundTrip: false,
      economy: EXAMPLE_MPG,
      economyUnit: "mpg_us",
      price: EXAMPLE_PRICE,
      priceUnit: "gal_us",
    });
    return {
      milesPerYear,
      monthly: res.oneWayCost / 12,
      yearly: res.oneWayCost,
    };
  });

  const sensitivityRows = [-0.1, 0, 0.1, 0.25].map((delta) => {
    const price = EXAMPLE_PRICE * (1 + delta);
    const res = calculateDriveCost({
      distance: 250,
      distanceUnit: "mi",
      roundTrip: false,
      economy: EXAMPLE_MPG,
      economyUnit: "mpg_us",
      price,
      priceUnit: "gal_us",
    });
    return {
      label: delta === 0 ? "Base example price" : `${delta > 0 ? "+" : ""}${Math.round(delta * 100)}%`,
      price,
      cost: res.oneWayCost,
    };
  });

  return (
    <section id="guide" className="border-t border-[var(--line)] bg-[var(--surface)] py-14 sm:py-16">
      <div className="container-app space-y-12">
        {/* 1. Quick Answer & Formula */}
        <div className="reading-col space-y-4">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)] sm:text-3xl">
            How to Calculate Fuel Cost for Any Drive
          </h2>
          <Callout variant="highlight" title="Quick Answer">
            Divide your trip distance by your vehicle fuel economy, then multiply by the fuel price:{" "}
            <strong className="font-mono text-[var(--ink)]">
              (Distance ÷ Economy) × Price
            </strong>
            . For a 250-mile drive at 30 MPG and an example price of $3.95/gal, you use 8.33
            gallons and spend <strong>$32.92</strong>.
          </Callout>
        </div>

        {/* 2. How it works in 3 steps */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
              Step 1
            </div>
            <h3 className="mt-1 font-heading text-base font-bold text-[var(--ink)]">
              Enter distance
            </h3>
            <p className="mt-1 text-xs text-[var(--muted)]">
              Type your one-way distance in miles or km and toggle round trip if you are driving
              back.
            </p>
          </Card>
          <Card>
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
              Step 2
            </div>
            <h3 className="mt-1 font-heading text-base font-bold text-[var(--ink)]">
              Pick economy
            </h3>
            <p className="mt-1 text-xs text-[var(--muted)]">
              Enter your MPG, L/100km, or km/L, or tap a vehicle preset chip for a typical starting
              figure.
            </p>
          </Card>
          <Card>
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
              Step 3
            </div>
            <h3 className="mt-1 font-heading text-base font-bold text-[var(--ink)]">
              Add example price
            </h3>
            <p className="mt-1 text-xs text-[var(--muted)]">
              Enter the pump price per gallon or litre to see total cost, cost per mile, and
              per-person split.
            </p>
          </Card>
        </div>

        {/* 3. One Way vs Round Trip Table */}
        <div className="reading-col space-y-3">
          <h3 className="font-heading text-xl font-bold text-[var(--ink)]">
            One Way vs. Round Trip Cost
          </h3>
          <p className="text-sm text-[var(--ink-2)]">
            Forgetting the return drive doubles your fuel bill unexpectedly. Below are example totals
            at 30 MPG and an example price of $3.95/gal.
          </p>
          <Table
            caption="One way vs round trip fuel cost at 30 MPG and $3.95/gal example price"
            getRowKey={(r) => String(r.miles)}
            columns={[
              { key: "miles", header: "One-way distance", render: (r) => `${r.miles} mi` },
              { key: "fuel", header: "One-way fuel", render: (r) => `${r.fuel.toFixed(2)} gal` },
              { key: "oneWay", header: "One way", render: (r) => `$${r.oneWay.toFixed(2)}` },
              { key: "roundTrip", header: "Round trip", render: (r) => `$${r.roundTrip.toFixed(2)}` },
            ]}
            rows={tripRows}
          />
        </div>

        {/* 4. Cost by Vehicle Type */}
        <div className="reading-col space-y-3">
          <h3 className="font-heading text-xl font-bold text-[var(--ink)]">
            Cost by Vehicle Type (100-Mile Trip)
          </h3>
          <p className="text-sm text-[var(--ink-2)]">
            Typical economy varies widely by vehicle class. Figures below use a 100-mile drive and
            an example price of $3.95/gal.
          </p>
          <Table
            caption="100-mile fuel cost by vehicle preset at $3.95/gal example price"
            getRowKey={(r) => r.label}
            columns={[
              { key: "label", header: "Vehicle type", render: (r) => r.label },
              { key: "mpg", header: "Typical MPG (US)", render: (r) => r.mpg.toFixed(0) },
              { key: "fuel", header: "Fuel used", render: (r) => `${r.fuel.toFixed(2)} gal` },
              { key: "cost", header: "100-mi cost", render: (r) => `$${r.cost.toFixed(2)}` },
            ]}
            rows={vehicleRows}
          />
        </div>

        {/* 5. Gas Budget Examples & 6. Annual Fuel Cost */}
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-3">
            <h3 className="font-heading text-xl font-bold text-[var(--ink)]">
              How Far Will Your Gas Budget Go?
            </h3>
            <p className="text-sm text-[var(--ink-2)]">
              Distance covered at 30 MPG and an example price of $3.95/gal.
            </p>
            <Table
              caption="Distance covered by common gas budgets"
              getRowKey={(r) => String(r.budget)}
              columns={[
                { key: "budget", header: "Budget", render: (r) => `$${r.budget}` },
                { key: "gal", header: "Fuel bought", render: (r) => `${r.gallons.toFixed(2)} gal` },
                { key: "mi", header: "Miles", render: (r) => `${r.miles.toFixed(1)} mi` },
                { key: "km", header: "km", render: (r) => `${r.km.toFixed(1)} km` },
              ]}
              rows={budgetRows}
            />
          </div>

          <div className="space-y-3">
            <h3 className="font-heading text-xl font-bold text-[var(--ink)]">
              Annual Fuel Cost by Yearly Mileage
            </h3>
            <p className="text-sm text-[var(--ink-2)]">
              Yearly and monthly fuel budgets at 30 MPG and $3.95/gal example price.
            </p>
            <Table
              caption="Annual fuel cost by yearly distance"
              getRowKey={(r) => String(r.milesPerYear)}
              columns={[
                {
                  key: "miles",
                  header: "Yearly distance",
                  render: (r) => `${r.milesPerYear.toLocaleString("en-US")} mi`,
                },
                { key: "monthly", header: "Per month", render: (r) => `$${r.monthly.toFixed(0)}` },
                { key: "yearly", header: "Per year", render: (r) => `$${r.yearly.toFixed(0)}` },
              ]}
              rows={annualRows}
            />
          </div>
        </div>

        {/* 7. Price Sensitivity */}
        <div className="reading-col space-y-3">
          <h3 className="font-heading text-xl font-bold text-[var(--ink)]">
            How Pump Price Changes Affect Your Total
          </h3>
          <p className="text-sm text-[var(--ink-2)]">
            Fuel cost scales directly with pump price. On a 250-mile drive at 30 MPG, a 10% swing
            in price changes the total by exactly 10%.
          </p>
          <Table
            caption="Price sensitivity on a 250-mile trip at 30 MPG"
            getRowKey={(r) => r.label}
            columns={[
              { key: "label", header: "Price change", render: (r) => r.label },
              { key: "price", header: "Example price / gal", render: (r) => `$${r.price.toFixed(2)}` },
              { key: "cost", header: "250-mi cost", render: (r) => `$${r.cost.toFixed(2)}` },
            ]}
            rows={sensitivityRows}
          />
        </div>

        {/* 8. Splitting cost, 9. Real cost & lowering it, 10. Units, 11. Mistakes */}
        <div className="grid gap-6 sm:grid-cols-2">
          <Callout variant="note" title="Splitting Cost & Extra Expenses">
            Divide total fuel cost by the number of passengers using the People sharing input.
            Remember to budget separately for tolls, parking, food, and routine vehicle wear.
          </Callout>

          <Callout variant="tip" title="Ways to Lower Your Trip Cost">
            Per US Department of Energy guidance (fueleconomy.gov), driving smoothly at posted
            highway speeds, keeping tires properly inflated, and avoiding unnecessary cargo weight
            all help reduce real-world fuel spend.
          </Callout>

          <Callout variant="note" title="Fuel Units Around the World">
            North America and the UK commonly use miles per gallon (MPG US vs. larger UK gallons).
            Europe, Canada, and Australia use L/100km, while India and Pakistan often use km/L.
          </Callout>

          <Callout variant="warning" title="Three Common Mistakes">
            1) Using sticker lab MPG instead of real-world economy. 2) Relying on an old fuel
            price. 3) Calculating one-way distance and forgetting the drive home.
          </Callout>
        </div>

        {/* 12. Related Calculators & Cross-Link */}
        <Card className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
              Related Calculator
            </div>
            <h3 className="font-heading text-lg font-bold text-[var(--ink)]">
              Not sure of your MPG? Calculate it from your last fill-up.
            </h3>
            <p className="text-xs text-[var(--muted)]">
              Measure your real-world L/100km, km/L, MPG, tank range, and car-to-car savings. More
              specialized calculators coming soon.
            </p>
          </div>
          <Link
            href="/fuel-consumption-calculator"
            className="inline-flex shrink-0 items-center gap-2 rounded-[var(--r-pill)] bg-[var(--accent)] px-5 py-2.5 text-sm font-bold text-[var(--accent-ink)] transition hover:bg-[var(--accent-hover)]"
          >
            Open Fuel Consumption
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Card>

        {/* 13. Methodology Box */}
        <Callout variant="note" title="Methodology & Constants">
          Calculations use 1 mile = 1.609344 km, 1 US gal = 3.785411784 L, and 1 UK gal = 4.54609
          L. Everything runs locally in your browser with nothing stored or sent. All prices shown in
          examples are example prices only. Updated {SITE_CONFIG.lastUpdated}.
        </Callout>
      </div>
    </section>
  );
}
