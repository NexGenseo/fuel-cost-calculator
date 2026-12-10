import { Callout, Card, Table } from "@/components/ui";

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

export function FuelCostGuideSection() {
  return (
    <section id="guide" className="border-t border-[var(--line)] bg-[var(--surface)] py-14 sm:py-16">
      <div className="container-app reading-col space-y-10">
        {/* Intro */}
        <div className="space-y-4">
          <div className="space-y-1.5">
            <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)] sm:text-3xl">
              Fuel Cost Calculator: See What Any Drive Costs
            </h2>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
              Updated December 2026
            </p>
          </div>
          <p className="text-[var(--ink-2)]">
            The same 1,000-mile drive costs $112.50 in a car that gets 32 MPG and $225 in a truck
            that gets 16 MPG, with gas at $3.60 a gallon. Half the fuel economy doubles the bill. A
            fuel cost calculator shows you that gap before you leave, so you can budget the trip,
            compare vehicles or split the cost fairly.
          </p>
          <p className="text-[var(--ink-2)]">
            Enter your distance, fuel economy and fuel price. The tool returns the cost of the
            drive, the fuel you need, and your cost per mile or kilometre. It also splits the cost
            between passengers.
          </p>
          <p className="text-[var(--ink-2)]">
            Switch between miles and km. Enter fuel economy in MPG, L/100km or km/L. Pick your
            currency. The result updates as you type.
          </p>
          <p className="text-[var(--ink-2)]">
            Your data stays with you. This tool runs in your browser. Nothing you enter is sent or
            stored, and the page loads over HTTPS.
          </p>
          <p className="text-[var(--ink-2)]">
            Prices are examples. The fuel price field starts with an example price. Replace it with
            the price you pay at the pump.
          </p>
        </div>

        {/* How the fuel cost calculator works */}
        <div className="space-y-3 border-t border-[var(--line)] pt-8">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)]">
            How the fuel cost calculator works
          </h2>
          <Callout variant="highlight" title="Quick answer">
            fuel cost = distance ÷ fuel economy × fuel price. A 300-mile drive at 32 MPG, with gas
            at $3.60 a gallon, uses 9.4 gallons and costs $33.75.
          </Callout>
          <p className="text-[var(--ink-2)]">
            The calculator does this math for you. It also shows your cost per mile or km, one-way
            and round-trip cost, and cost per person.
          </p>
        </div>

        {/* The fuel cost formula */}
        <div className="space-y-4 border-t border-[var(--line)] pt-8">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)]">
            The fuel cost formula
          </h2>
          <p className="text-[var(--ink-2)]">
            Fuel cost is the money you spend on the fuel a drive uses. Two steps give you the
            number:
          </p>
          <ul className="list-disc space-y-1.5 ps-5 text-[var(--ink-2)]">
            <li>Fuel used = distance ÷ fuel economy (in MPG)</li>
            <li>Fuel cost = fuel used × price per gallon</li>
          </ul>
          <p className="text-[var(--ink-2)]">
            In metric units, litres used = distance in km × L/100km ÷ 100. Then multiply the litres
            by the price per litre.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <Card>
              <h3 className="font-heading text-lg font-bold text-[var(--ink)]">
                Worked example in miles
              </h3>
              <p className="mt-2 text-sm text-[var(--ink-2)]">
                You drive 300 miles in a car that gets 32 MPG. Gas costs $3.60 a gallon.
              </p>
              <ul className="mt-3 space-y-1 text-sm text-[var(--ink-2)]">
                <li>Fuel used: 300 ÷ 32 = 9.375 gallons</li>
                <li>Fuel cost: 9.375 × $3.60 = $33.75</li>
                <li>Cost per mile: $33.75 ÷ 300 = $0.1125, or about 11 cents</li>
              </ul>
            </Card>

            <Card>
              <h3 className="font-heading text-lg font-bold text-[var(--ink)]">
                Worked example in kilometres
              </h3>
              <p className="mt-2 text-sm text-[var(--ink-2)]">
                You drive 480 km in a car that uses 7.4 L/100km. Fuel costs 1.80 per litre. The
                currency does not change the math.
              </p>
              <ul className="mt-3 space-y-1 text-sm text-[var(--ink-2)]">
                <li>Fuel used: 480 × 7.4 ÷ 100 = 35.5 litres</li>
                <li>Fuel cost: 35.52 × 1.80 = 63.94</li>
                <li>Cost per km: 63.94 ÷ 480 = 0.133</li>
              </ul>
            </Card>
          </div>

          <div className="space-y-2 pt-2">
            <h3 className="font-heading text-xl font-bold text-[var(--ink)]">
              Cost per mile and cost per km
            </h3>
            <p className="text-[var(--ink-2)]">
              Cost per mile is the price per gallon divided by your MPG. At $3.60 and 32 MPG, that is
              $0.1125.
            </p>
            <p className="text-[var(--ink-2)]">
              Cost per km is the price per litre × L/100km ÷ 100. At 1.80 and 7.4 L/100km, that is
              0.133.
            </p>
            <p className="text-[var(--ink-2)]">
              This number covers fuel only. Insurance, tyres and repairs come on top.
            </p>
          </div>
        </div>

        {/* Fuel economy units explained */}
        <div className="space-y-4 border-t border-[var(--line)] pt-8">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)]">
            Fuel economy units explained
          </h2>
          <p className="text-[var(--ink-2)]">
            Fuel economy measures how far a vehicle travels on a set amount of fuel, or how much
            fuel it burns over a set distance. Four units are common:
          </p>
          <ul className="list-disc space-y-1.5 ps-5 text-[var(--ink-2)]">
            <li>
              <strong>MPG (US):</strong> miles per US gallon. Higher is better.
            </li>
            <li>
              <strong>MPG (UK):</strong> miles per UK gallon. Higher is better.
            </li>
            <li>
              <strong>L/100km:</strong> litres per 100 km. Lower is better.
            </li>
            <li>
              <strong>km/L:</strong> kilometres per litre. Higher is better.
            </li>
          </ul>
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
          <p className="text-[var(--ink-2)]">
            A UK gallon (4.546 litres) is bigger than a US gallon (3.785 litres). The same car
            shows a higher UK MPG number. A car at 30 US MPG is about 36 UK MPG.
          </p>
          <p className="text-[var(--ink-2)]">
            To convert, divide 235.2 by the L/100km figure to get US MPG.
          </p>
        </div>

        {/* Three ways to use the calculator */}
        <div className="space-y-4 border-t border-[var(--line)] pt-8">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)]">
            Three ways to use the calculator
          </h2>
          <p className="text-[var(--ink-2)]">
            The fuel cost calculator has three modes. Pick the one that matches your question.
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            <Card>
              <h3 className="font-heading text-base font-bold text-[var(--ink)]">Drive cost</h3>
              <p className="mt-1.5 text-sm text-[var(--ink-2)]">
                Enter distance, fuel economy and fuel price. You get the total cost, fuel used,
                cost per mile or km, and the one-way and round-trip cost. Add the number of people
                to split the bill.
              </p>
            </Card>
            <Card>
              <h3 className="font-heading text-base font-bold text-[var(--ink)]">Gas budget</h3>
              <p className="mt-1.5 text-sm text-[var(--ink-2)]">
                Start with what you want to spend. The tool shows how far that money takes you at
                your fuel economy and price.
              </p>
            </Card>
            <Card>
              <h3 className="font-heading text-base font-bold text-[var(--ink)]">Fill-up cost</h3>
              <p className="mt-1.5 text-sm text-[var(--ink-2)]">
                See what a tank of fuel costs at the price you enter.
              </p>
            </Card>
          </div>
          <div className="space-y-2">
            <h3 className="font-heading text-xl font-bold text-[var(--ink)]">Vehicle presets</h3>
            <p className="text-[var(--ink-2)]">
              Tap Compact, Sedan, SUV, Pickup or Hybrid to load a typical fuel economy. These are
              starting points. Edit the number to match your own vehicle.
            </p>
            <p className="text-[var(--ink-2)]">
              When you finish, copy the link, copy a summary, or print the result as a PDF.
            </p>
          </div>
        </div>

        {/* Gas cost by distance */}
        <div className="space-y-6 border-t border-[var(--line)] pt-8">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)]">
            Gas cost by distance
          </h2>
          <p className="text-[var(--ink-2)]">
            The tables below use 32 MPG (about 7.4 L/100km) and an example price of $3.60 per
            gallon. Your numbers will differ. Enter your own fuel economy and price in the tool for
            an exact result.
          </p>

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
                { key: "cost", header: "Cost", render: (r) => r.cost },
              ]}
              rows={DISTANCE_COST_TABLE}
            />
          </div>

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
                { key: "cost", header: "Cost at $3.60", render: (r) => r.cost },
              ]}
              rows={GALLONS_COST_TABLE}
            />
          </div>

          <div className="space-y-3">
            <h3 className="font-heading text-xl font-bold text-[var(--ink)]">Cost by drive time</h3>
            <p className="text-sm text-[var(--ink-2)]">
              This table assumes an average speed of 60 mph (97 km/h). Slower traffic and higher
              speeds change the result.
            </p>
            <Table
              caption="Cost by drive time at 60 mph, 32 MPG, and $3.60 per gallon"
              getRowKey={(r) => r.time}
              columns={[
                { key: "time", header: "Drive time", render: (r) => r.time },
                { key: "distance", header: "Distance", render: (r) => r.distance },
                { key: "fuel", header: "Fuel used", render: (r) => r.fuel },
                { key: "cost", header: "Cost", render: (r) => r.cost },
              ]}
              rows={DRIVE_TIME_TABLE}
            />
          </div>
        </div>

        {/* How much gas will I need, and how far will my money go? */}
        <div className="space-y-4 border-t border-[var(--line)] pt-8">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)]">
            How much gas will I need, and how far will my money go?
          </h2>
          <h3 className="font-heading text-xl font-bold text-[var(--ink)]">Gas needed for a trip</h3>
          <p className="text-[var(--ink-2)]">
            Divide the distance by your fuel economy. A 500-mile drive at 32 MPG needs 15.6 gallons
            (59 litres). The same drive at 25 MPG needs 20 gallons (76 litres).
          </p>
          <h3 className="font-heading text-xl font-bold text-[var(--ink)]">
            How far will $20 of gas take you?
          </h3>
          <p className="text-[var(--ink-2)]">
            Divide your money by the fuel price to get gallons. Then multiply by your MPG. At $3.60
            a gallon and 32 MPG, $20 buys 5.6 gallons and takes you about 178 miles.
          </p>
          <Table
            caption="Distance covered by gas budget at $3.60 per gallon and 32 MPG"
            getRowKey={(r) => r.budget}
            columns={[
              { key: "budget", header: "Budget", render: (r) => r.budget },
              { key: "gallons", header: "Gallons", render: (r) => r.gallons },
              { key: "distance", header: "Distance", render: (r) => r.distance },
            ]}
            rows={BUDGET_TABLE}
          />
        </div>

        {/* Round trips and splitting the cost */}
        <div className="space-y-4 border-t border-[var(--line)] pt-8">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)]">
            Round trips and splitting the cost
          </h2>
          <h3 className="font-heading text-xl font-bold text-[var(--ink)]">
            One way vs round trip
          </h3>
          <p className="text-[var(--ink-2)]">
            A map shows the distance one way. Your tank pays for the drive home too. The 300-mile
            example costs $33.75 one way and $67.50 round trip.
          </p>
          <p className="text-[var(--ink-2)]">
            Forgetting the return leg is the most common mistake in trip budgets.
          </p>
          <h3 className="font-heading text-xl font-bold text-[var(--ink)]">Splitting gas money</h3>
          <p className="text-[var(--ink-2)]">
            Divide the total by the number of people in the car. Three people sharing the $67.50
            round trip pay $22.50 each.
          </p>
          <p className="text-[var(--ink-2)]">
            Agree up front if you will also share tolls and parking. The calculator counts fuel
            only.
          </p>
        </div>

        {/* Monthly and yearly fuel cost */}
        <div className="space-y-4 border-t border-[var(--line)] pt-8">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)]">
            Monthly and yearly fuel cost
          </h2>
          <p className="text-[var(--ink-2)]">
            A single trip matters less than what you spend over a year. For a weekly drive, multiply
            the weekly miles by 52, then divide by 12 for monthly miles.
          </p>
          <p className="text-[var(--ink-2)]">
            Example: 250 miles a week is about 1,083 miles a month. At 32 MPG and $3.60 a gallon,
            that costs about $121.88 a month, or $1,462.50 a year.
          </p>
          <Table
            caption="Yearly fuel cost at 32 MPG and $3.60 per gallon"
            getRowKey={(r) => r.miles}
            columns={[
              { key: "miles", header: "Miles per year", render: (r) => r.miles },
              { key: "cost", header: "Fuel cost at 32 MPG and $3.60", render: (r) => r.cost },
            ]}
            rows={ANNUAL_TABLE}
          />
          <p className="text-[var(--ink-2)]">A better MPG saves more as your yearly miles go up.</p>
        </div>

        {/* Fuel cost by vehicle type */}
        <div className="space-y-4 border-t border-[var(--line)] pt-8">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)]">
            Fuel cost by vehicle type
          </h2>
          <p className="text-[var(--ink-2)]">
            The same 100 miles costs very different amounts in different vehicles. These are round
            example figures, not specific models. Price is $3.60 per gallon.
          </p>
          <Table
            caption="100-mile fuel cost by vehicle type at $3.60 per gallon"
            getRowKey={(r) => r.vehicle}
            columns={[
              { key: "vehicle", header: "Vehicle", render: (r) => r.vehicle },
              { key: "economy", header: "Economy", render: (r) => r.economy },
              { key: "l100", header: "L/100km", render: (r) => r.l100 },
              { key: "cost100", header: "Cost for 100 miles", render: (r) => r.cost100 },
              { key: "perMile", header: "Cost per mile", render: (r) => r.perMile },
            ]}
            rows={VEHICLE_COST_TABLE}
          />
          <p className="text-[var(--ink-2)]">
            The formula works for petrol, diesel and hybrid vehicles. It only needs your fuel
            economy and fuel price.
          </p>
          <p className="text-[var(--ink-2)]">
            Electric vehicles use kilowatt-hours, not gallons. For an EV, multiply kWh per 100 km by
            the electricity price, then divide by 100 to get the cost per km.
          </p>
        </div>

        {/* Fuel cost vs the full cost of driving */}
        <div className="space-y-4 border-t border-[var(--line)] pt-8">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)]">
            Fuel cost vs the full cost of driving
          </h2>
          <p className="text-[var(--ink-2)]">
            Fuel is a variable cost. It rises with every mile. Insurance, depreciation, registration
            and most maintenance behave differently, which is why fleet managers track them
            separately.
          </p>
          <p className="text-[var(--ink-2)]">
            Use the fuel-only figure for trip budgets, commute comparisons and cost sharing. Use a
            full cost-per-mile figure when you compare owning two vehicles.
          </p>
          <p className="text-[var(--ink-2)]">
            Do not set a fuel-only number against the IRS standard mileage rate. The IRS builds that
            rate from a study of the fixed and variable costs of running a car, so it covers more
            than fuel. The current rate is on{" "}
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
        </div>

        {/* How fuel price changes your cost */}
        <div className="space-y-4 border-t border-[var(--line)] pt-8">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)]">
            How fuel price changes your cost
          </h2>
          <p className="text-[var(--ink-2)]">
            Fuel price moves your total in a straight line. A 10% price rise adds 10% to the bill.
          </p>
          <p className="text-[var(--ink-2)]">
            Take the 300-mile drive at 32 MPG. It uses 9.375 gallons.
          </p>
          <Table
            caption="Effect of fuel price changes on a 300-mile trip at 32 MPG"
            getRowKey={(r) => r.price}
            columns={[
              { key: "price", header: "Price per gallon", render: (r) => r.price },
              { key: "cost", header: "Trip cost", render: (r) => r.cost },
            ]}
            rows={PRICE_SENSITIVITY_TABLE}
          />
          <p className="text-[var(--ink-2)]">
            The result panel shows what a 10% drop or rise in price does to your total. Check a
            current local price before a long drive.
          </p>
        </div>

        {/* Why your real fuel cost can differ */}
        <div className="space-y-4 border-t border-[var(--line)] pt-8">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)]">
            Why your real fuel cost can differ
          </h2>
          <p className="text-[var(--ink-2)]">
            Official fuel economy ratings come from standardized tests. They describe a repeatable
            test, not your commute. Your real figure moves with speed, load, weather and traffic. A
            fuel cost calculator is only as accurate as the economy number you enter.
          </p>

          <h3 className="font-heading text-xl font-bold text-[var(--ink)]">Measure your real MPG</h3>
          <ol className="list-decimal space-y-1.5 ps-5 text-[var(--ink-2)]">
            <li>Fill the tank and reset the trip meter.</li>
            <li>Drive as you normally do.</li>
            <li>Refill. Divide the miles driven by the gallons you added.</li>
            <li>Average a few tanks for a steadier number. Use this figure in the tool.</li>
          </ol>

          <h3 className="font-heading text-xl font-bold text-[var(--ink)]">What changes your MPG</h3>
          <p className="text-[var(--ink-2)]">
            The U.S. Department of Energy (fueleconomy.gov) lists these effects:
          </p>
          <ul className="list-disc space-y-1.5 ps-5 text-[var(--ink-2)]">
            <li>
              <strong>Speeding and hard braking:</strong> can cut mileage by roughly 15% to 30% at
              highway speeds and 10% to 40% in stop-and-go traffic.
            </li>
            <li>
              <strong>Roof boxes:</strong> a large rooftop box can cut fuel economy by 2% to 8% in
              the city and 6% to 17% on the highway.
            </li>
            <li>
              <strong>Extra weight:</strong> an extra 100 pounds can lower MPG by about 1%.
            </li>
            <li>
              <strong>Idling:</strong> an idling engine burns about a quarter to a half gallon an
              hour.
            </li>
            <li>
              <strong>Tyre pressure:</strong> correct pressure improves mileage by 0.6% on average,
              up to 3% in some cases.
            </li>
            <li>Hills, wind, cold weather and short trips also raise fuel use.</li>
          </ul>
        </div>

        {/* What this calculator can't do */}
        <div className="space-y-4 border-t border-[var(--line)] pt-8">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)]">
            What this calculator can’t do
          </h2>
          <p className="text-[var(--ink-2)]">
            This fuel cost calculator estimates fuel only. Know its limits:
          </p>
          <ul className="list-disc space-y-1.5 ps-5 text-[var(--ink-2)]">
            <li>No live prices. It uses the price you enter. The starting price is an example.</li>
            <li>No tolls, parking or repairs. Add those yourself.</li>
            <li>No electric vehicle costs. It works for petrol, diesel and hybrid vehicles.</li>
            <li>No guarantee of real-world MPG. Results are as accurate as your inputs.</li>
            <li>No data is saved. The tool runs in your browser and stores nothing you enter.</li>
          </ul>
        </div>

        {/* Sources and updates */}
        <div className="space-y-4 border-t border-[var(--line)] pt-8">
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
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
            Last updated December 2026.
          </p>

          <h3 className="font-heading text-xl font-bold text-[var(--ink)]">
            Who oversees fuel economy and price data
          </h3>
          <p className="text-[var(--ink-2)]">
            In the US, the Environmental Protection Agency (EPA) sets the test procedures and
            publishes official fuel economy ratings. The EPA and the Department of Energy (DOE) run
            fueleconomy.gov together. The Energy Information Administration (EIA), part of the DOE,
            publishes retail fuel prices. AAA, a private motor club, publishes daily price
            averages.
          </p>
          <p className="text-[var(--ink-2)]">
            In Europe and the UK, official consumption figures come from WLTP type-approval
            testing.
          </p>

          <h3 className="font-heading text-xl font-bold text-[var(--ink)]">
            How the examples are calculated
          </h3>
          <p className="text-[var(--ink-2)]">
            Every table and worked example on this page comes from the formulas above, using the
            inputs stated beside each one. Enter your own numbers in the tool for an exact result.
          </p>
        </div>
      </div>
    </section>
  );
}
