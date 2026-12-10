"use client";

import * as React from "react";

/**
 * Single shared IntersectionObserver hook for all infographics.
 * Adds `is-in` once when >=35% visible (or on first paint for hero), then unobserves.
 */
export function useSharedInfographicObserver(rootRef: React.RefObject<HTMLElement | null>) {
  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-ig]"));
    if (reduced || typeof IntersectionObserver === "undefined") {
      targets.forEach((el) => el.classList.add("is-in"));
      return;
    }

    root.classList.add("js-ig-motion");

    const heroEl = root.querySelector<HTMLElement>("[data-ig-hero]");
    if (heroEl) {
      requestAnimationFrame(() => heroEl.classList.add("is-in"));
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.35 },
    );

    targets.forEach((el) => {
      if (!el.hasAttribute("data-ig-hero")) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [rootRef]);
}

function InfographicFigure({
  caption,
  takeaway,
  isHero = false,
  children,
}: {
  caption: string;
  takeaway: string;
  isHero?: boolean;
  children: React.ReactNode;
}) {
  return (
    <figure
      data-ig=""
      {...(isHero ? { "data-ig-hero": "" } : {})}
      className="my-6 rounded-[6px] border border-[var(--guide-border)] bg-[var(--guide-bg)] p-4 sm:p-5"
    >
      <figcaption className="guide-heading mb-3 text-[16px] font-semibold text-[var(--guide-ink)]">
        {caption}
      </figcaption>
      {children}
      <p className="mt-3 text-[14px] text-[var(--guide-muted)]">{takeaway}</p>
    </figure>
  );
}

/* 1. Hero Comparison */
export function HeroComparisonGraphic() {
  const [active, setActive] = React.useState<string | null>(null);
  const items = [
    {
      id: "car",
      label: "32 MPG car",
      value: "$112.50",
      width: 220,
      fill: "var(--guide-teal)",
      aria: "32 MPG car: $112.50 for 1,000 miles at $3.60 per gallon",
    },
    {
      id: "truck",
      label: "16 MPG truck",
      value: "$225.00",
      width: 440,
      fill: "var(--guide-rust)",
      aria: "16 MPG truck: $225.00 for 1,000 miles at $3.60 per gallon",
    },
  ];

  return (
    <InfographicFigure
      isHero
      caption="Half the fuel economy doubles the bill"
      takeaway="Same 1,000-mile drive at $3.60 per gallon."
    >
      <div className={active ? "ig-has-active" : ""}>
        <svg
          viewBox="0 0 640 120"
          className="h-auto w-full"
          role="img"
          aria-labelledby="ig-hero-title ig-hero-desc"
        >
          <title id="ig-hero-title">1,000-mile fuel cost comparison: 32 MPG car vs 16 MPG truck</title>
          <desc id="ig-hero-desc">
            At $3.60 per gallon, a 32 MPG car costs $112.50 while a 16 MPG truck costs $225.00.
          </desc>
          {items.map((item, idx) => {
            const y = idx === 0 ? 14 : 68;
            const isAct = active === item.id;
            return (
              <g
                key={item.id}
                tabIndex={0}
                role="button"
                aria-label={item.aria}
                onMouseEnter={() => setActive(item.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(item.id)}
                onBlur={() => setActive(null)}
                className={`ig-interactive-item ${isAct ? "is-active" : ""}`}
              >
                <text
                  x="0"
                  y={y + 22}
                  fill="var(--guide-ink)"
                  fontSize="14"
                  fontWeight="600"
                  className="guide-heading"
                >
                  {item.label}
                </text>
                <rect
                  x="116"
                  y={y}
                  width={item.width}
                  height="34"
                  rx="4"
                  fill={item.fill}
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  className="ig-bar-x"
                />
                <text
                  x={124 + item.width}
                  y={y + 22}
                  fill="var(--guide-ink)"
                  fontSize="15"
                  fontWeight="700"
                  style={{ transitionDelay: `${600 + idx * 80}ms` }}
                  className="ig-val tabular-nums"
                >
                  {item.value}
                </text>
              </g>
            );
          })}
        </svg>
        <div className="min-h-[20px] text-xs text-[var(--guide-muted)]">
          {active ? items.find((i) => i.id === active)?.aria : "Hover or focus a bar to inspect."}
        </div>
      </div>
    </InfographicFigure>
  );
}

/* 2. Formula Flow */
export function FormulaFlowGraphic() {
  const [active, setActive] = React.useState<string | null>(null);
  const nodes = [
    { id: "dist", x: 10, w: 126, label: "Distance", val: "300 mi", op: "÷" },
    { id: "mpg", x: 162, w: 126, label: "Economy", val: "32 MPG", op: "=" },
    { id: "gal", x: 314, w: 126, label: "Fuel used", val: "9.375 gal", op: "×" },
    { id: "price", x: 466, w: 112, label: "Price", val: "$3.60", op: "=" },
    { id: "total", x: 604, w: 116, label: "Total cost", val: "$33.75", op: null },
  ];

  return (
    <InfographicFigure
      caption="How distance, fuel economy and price flow to total cost"
      takeaway="Cost per mile = $33.75 ÷ 300 = $0.1125."
    >
      <div className={active ? "ig-has-active" : ""}>
        <svg
          viewBox="0 0 730 96"
          className="h-auto w-full"
          role="img"
          aria-labelledby="ig-flow-title ig-flow-desc"
        >
          <title id="ig-flow-title">Fuel cost calculation flow</title>
          <desc id="ig-flow-desc">
            300 miles divided by 32 MPG equals 9.375 gallons. Multiplied by $3.60 equals $33.75
            total, or $0.1125 per mile.
          </desc>
          {nodes.map((n, idx) => {
            const isTotal = n.id === "total";
            const isAct = active === n.id;
            return (
              <g
                key={n.id}
                tabIndex={0}
                role="button"
                aria-label={`${n.label}: ${n.val}`}
                onMouseEnter={() => setActive(n.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(n.id)}
                onBlur={() => setActive(null)}
                style={{ transitionDelay: `${idx * 150}ms` }}
                className={`ig-node ig-interactive-item ${isAct ? "is-active" : ""}`}
              >
                <rect
                  x={n.x}
                  y="10"
                  width={n.w}
                  height="64"
                  rx="6"
                  fill={isTotal ? "var(--guide-violet)" : "var(--guide-chrome)"}
                  stroke={isTotal ? "var(--guide-violet)" : "var(--guide-border)"}
                  strokeWidth="1.5"
                />
                <text
                  x={n.x + n.w / 2}
                  y="32"
                  textAnchor="middle"
                  fontSize="13"
                  fill={isTotal ? "#FFFFFF" : "var(--guide-muted)"}
                >
                  {n.label}
                </text>
                <text
                  x={n.x + n.w / 2}
                  y="56"
                  textAnchor="middle"
                  fontSize="16"
                  fontWeight="700"
                  fill={isTotal ? "#FFFFFF" : "var(--guide-ink)"}
                  className="tabular-nums"
                >
                  {n.val}
                </text>
                {n.op ? (
                  <text
                    x={n.x + n.w + 13}
                    y="48"
                    textAnchor="middle"
                    fontSize="18"
                    fontWeight="700"
                    fill="var(--guide-violet)"
                  >
                    {n.op}
                  </text>
                ) : null}
              </g>
            );
          })}
        </svg>
        <div className="min-h-[20px] text-xs text-[var(--guide-muted)]">
          {active
            ? `${nodes.find((n) => n.id === active)?.label}: ${
                nodes.find((n) => n.id === active)?.val
              }`
            : "Step-by-step flow for 300 miles at 32 MPG and $3.60 per gallon."}
        </div>
      </div>
    </InfographicFigure>
  );
}

/* 3. Vehicle Type Bars */
export function VehicleTypeBarsGraphic() {
  const [active, setActive] = React.useState<string | null>(null);
  const rows = [
    { id: "hybrid", name: "Hybrid (50 MPG)", cost: 7.2, label: "$7.20" },
    { id: "compact", name: "Compact (35 MPG)", cost: 10.29, label: "$10.29" },
    { id: "sedan", name: "Sedan (30 MPG)", cost: 12.0, label: "$12.00" },
    { id: "suv", name: "SUV (24 MPG)", cost: 15.0, label: "$15.00" },
    { id: "pickup", name: "Pickup (18 MPG)", cost: 20.0, label: "$20.00" },
    { id: "rv", name: "RV (10 MPG)", cost: 36.0, label: "$36.00" },
  ];

  return (
    <InfographicFigure
      caption="100-mile fuel cost by vehicle type at $3.60 per gallon"
      takeaway="An RV costs five times as much per 100 miles as a hybrid."
    >
      <div className={active ? "ig-has-active" : ""}>
        <svg
          viewBox="0 0 640 240"
          className="h-auto w-full"
          role="img"
          aria-labelledby="ig-veh-title ig-veh-desc"
        >
          <title id="ig-veh-title">Fuel cost for 100 miles by vehicle type</title>
          <desc id="ig-veh-desc">
            Sorted low to high at $3.60 per gallon: Hybrid $7.20, Compact $10.29, Sedan $12.00,
            SUV $15.00, Pickup $20.00, RV $36.00.
          </desc>
          {rows.map((r, idx) => {
            const y = 8 + idx * 38;
            const barW = Math.round((r.cost / 36) * 370);
            const isAct = active === r.id;
            return (
              <g
                key={r.id}
                tabIndex={0}
                role="button"
                aria-label={`${r.name}: ${r.label} for 100 miles`}
                onMouseEnter={() => setActive(r.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(r.id)}
                onBlur={() => setActive(null)}
                className={`ig-interactive-item ${isAct ? "is-active" : ""}`}
              >
                <text x="0" y={y + 19} fill="var(--guide-ink)" fontSize="13.5" fontWeight="600">
                  {r.name}
                </text>
                <rect
                  x="165"
                  y={y + 2}
                  width={barW}
                  height="24"
                  rx="4"
                  fill="var(--guide-teal)"
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  className="ig-bar-x"
                />
                <text
                  x={173 + barW}
                  y={y + 19}
                  fill="var(--guide-ink)"
                  fontSize="14"
                  fontWeight="700"
                  style={{ transitionDelay: `${500 + idx * 80}ms` }}
                  className="ig-val tabular-nums"
                >
                  {r.label}
                </text>
              </g>
            );
          })}
        </svg>
        <div className="min-h-[20px] text-xs text-[var(--guide-muted)]">
          {active
            ? `${rows.find((r) => r.id === active)?.name}: ${
                rows.find((r) => r.id === active)?.label
              } per 100 miles`
            : "Hover or focus a bar to compare."}
        </div>
      </div>
    </InfographicFigure>
  );
}

/* 4. Real-World MPG Factors */
export function MpgFactorsGraphic() {
  const [active, setActive] = React.useState<string | null>(null);
  // Scale: -45% (x=175) to +10% (x=545) => 1% = 6.72px, 0% at x=478
  const zeroX = 478;
  const pxPerPct = 6.5;
  const factors = [
    {
      id: "speed",
      label: "Speeding & braking",
      min: -40,
      max: -10,
      text: "10–40% loss",
      fill: "var(--guide-rust)",
    },
    {
      id: "roof",
      label: "Roof boxes",
      min: -17,
      max: -2,
      text: "2–17% loss",
      fill: "var(--guide-rust)",
    },
    {
      id: "weight",
      label: "Extra 100 lb weight",
      min: -2,
      max: -0.5,
      text: "~1% loss",
      fill: "var(--guide-rust)",
    },
    {
      id: "tyres",
      label: "Correct tyre pressure",
      min: 0.6,
      max: 3,
      text: "0.6–3% gain",
      fill: "var(--guide-green)",
    },
  ];

  return (
    <InfographicFigure
      caption="Real-world factors that raise or lower your MPG"
      takeaway="Source: U.S. Department of Energy (fueleconomy.gov)."
    >
      <div className={active ? "ig-has-active" : ""}>
        <svg
          viewBox="0 0 640 175"
          className="h-auto w-full"
          role="img"
          aria-labelledby="ig-mpg-title ig-mpg-desc"
        >
          <title id="ig-mpg-title">Effects on fuel economy from driving habits and vehicle load</title>
          <desc id="ig-mpg-desc">
            Speeding and hard braking cut MPG by 10 to 40%. Roof boxes cut 2 to 17%. Extra 100 lb
            cuts about 1%. Correct tyre pressure improves MPG by 0.6 to 3%.
          </desc>
          {/* 0% reference line */}
          <line x1={zeroX} y1="6" x2={zeroX} y2="148" stroke="var(--guide-border)" strokeWidth="1.5" />
          <text x={zeroX} y="164" textAnchor="middle" fontSize="13" fill="var(--guide-muted)">
            0% (baseline)
          </text>

          {factors.map((f, idx) => {
            const y = 12 + idx * 34;
            const x1 = zeroX + f.min * pxPerPct;
            const x2 = zeroX + f.max * pxPerPct;
            const w = Math.max(8, x2 - x1);
            const isAct = active === f.id;
            return (
              <g
                key={f.id}
                tabIndex={0}
                role="button"
                aria-label={`${f.label}: ${f.text}`}
                onMouseEnter={() => setActive(f.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(f.id)}
                onBlur={() => setActive(null)}
                className={`ig-interactive-item ${isAct ? "is-active" : ""}`}
              >
                <text x="0" y={y + 18} fill="var(--guide-ink)" fontSize="13.5" fontWeight="600">
                  {f.label}
                </text>
                <rect
                  x={x1}
                  y={y + 2}
                  width={w}
                  height="22"
                  rx="4"
                  fill={f.fill}
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  className="ig-bar-x"
                />
                <text
                  x={f.min < 0 ? x2 + 8 : x2 + 8}
                  y={y + 18}
                  fill="var(--guide-ink)"
                  fontSize="13"
                  fontWeight="700"
                  style={{ transitionDelay: `${450 + idx * 80}ms` }}
                  className="ig-val tabular-nums"
                >
                  {f.text}
                </text>
              </g>
            );
          })}
        </svg>
        <div className="min-h-[20px] text-xs text-[var(--guide-muted)]">
          {active
            ? `${factors.find((f) => f.id === active)?.label}: ${
                factors.find((f) => f.id === active)?.text
              }`
            : "Losses shown in amber-rust; gain shown in green."}
        </div>
      </div>
    </InfographicFigure>
  );
}

/* 5. Round Trip & 3-Way Split Flow */
export function RoundTripSplitGraphic() {
  const steps = [
    { id: "one", title: "One way", sub: "300 miles", val: "$33.75" },
    { id: "round", title: "Round trip", sub: "600 miles", val: "$67.50" },
    { id: "split", title: "Split 3 ways", sub: "3 passengers", val: "$22.50 each" },
  ];

  return (
    <InfographicFigure
      caption="One-way vs round-trip cost and splitting 3 ways"
      takeaway="The return leg doubles your bill; dividing by 3 brings it to $22.50 per person."
    >
      <svg
        viewBox="0 0 640 100"
        className="h-auto w-full"
        role="img"
        aria-labelledby="ig-rt-title ig-rt-desc"
      >
        <title id="ig-rt-title">One way, round trip, and split cost flow</title>
        <desc id="ig-rt-desc">
          One way 300 miles costs $33.75. Round trip 600 miles costs $67.50. Split between 3
          people costs $22.50 each.
        </desc>
        {steps.map((s, idx) => {
          const x = idx * 220;
          return (
            <g
              key={s.id}
              tabIndex={0}
              role="button"
              aria-label={`${s.title} (${s.sub}): ${s.val}`}
              style={{ transitionDelay: `${idx * 150}ms` }}
              className="ig-node ig-interactive-item"
            >
              <rect
                x={x}
                y="8"
                width="196"
                height="80"
                rx="6"
                fill="var(--guide-chrome)"
                stroke={idx === 1 ? "var(--guide-teal)" : "var(--guide-border)"}
                strokeWidth="1.5"
              />
              <text x={x + 14} y="30" fontSize="13" fontWeight="600" fill="var(--guide-muted)">
                {s.title} · {s.sub}
              </text>
              <text
                x={x + 14}
                y="62"
                fontSize="20"
                fontWeight="700"
                fill="var(--guide-ink)"
                className="tabular-nums"
              >
                {s.val}
              </text>
              {idx < 2 ? (
                <text
                  x={x + 208}
                  y="54"
                  textAnchor="middle"
                  fontSize="18"
                  fontWeight="700"
                  fill="var(--guide-teal)"
                >
                  →
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>
    </InfographicFigure>
  );
}

/* 6. Price Sensitivity Straight-Line Chart */
export function PriceSensitivityGraphic() {
  const [active, setActive] = React.useState<string | null>(null);
  const pts = [
    { id: "p1", x: 110, y: 120, price: "$3.20", cost: "$30.00" },
    { id: "p2", x: 320, y: 80, price: "$3.60", cost: "$33.75" },
    { id: "p3", x: 530, y: 40, price: "$4.00", cost: "$37.50" },
  ];

  return (
    <InfographicFigure
      caption="How pump price changes your 300-mile trip cost"
      takeaway="A 10% price rise adds 10% to your fuel bill."
    >
      <div className={active ? "ig-has-active" : ""}>
        <svg
          viewBox="0 0 640 165"
          className="h-auto w-full"
          role="img"
          aria-labelledby="ig-ps-title ig-ps-desc"
        >
          <title id="ig-ps-title">300-mile trip cost by gas price at 32 MPG</title>
          <desc id="ig-ps-desc">
            At $3.20 per gallon the trip costs $30.00. At $3.60 it costs $33.75. At $4.00 it costs
            $37.50.
          </desc>
          <line x1="60" y1="140" x2="590" y2="140" stroke="var(--guide-border)" strokeWidth="1.5" />
          <path
            d="M 110 120 L 320 80 L 530 40"
            fill="none"
            stroke="var(--guide-teal)"
            strokeWidth="3"
            strokeLinecap="round"
            className="ig-line"
          />
          {pts.map((pt, idx) => {
            const isAct = active === pt.id;
            return (
              <g
                key={pt.id}
                tabIndex={0}
                role="button"
                aria-label={`${pt.price} per gallon equals ${pt.cost} trip cost`}
                onMouseEnter={() => setActive(pt.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(pt.id)}
                onBlur={() => setActive(null)}
                style={{ transitionDelay: `${450 + idx * 120}ms` }}
                className={`ig-val ig-interactive-item ${isAct ? "is-active" : ""}`}
              >
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="6"
                  fill="var(--guide-bg)"
                  stroke="var(--guide-teal)"
                  strokeWidth="3"
                />
                <text
                  x={pt.x}
                  y={pt.y - 14}
                  textAnchor="middle"
                  fontSize="14"
                  fontWeight="700"
                  fill="var(--guide-ink)"
                  className="tabular-nums"
                >
                  {pt.cost}
                </text>
                <text
                  x={pt.x}
                  y="158"
                  textAnchor="middle"
                  fontSize="13"
                  fill="var(--guide-muted)"
                  className="tabular-nums"
                >
                  {pt.price}/gal
                </text>
              </g>
            );
          })}
        </svg>
        <div className="min-h-[20px] text-xs text-[var(--guide-muted)]">
          {active
            ? `${pts.find((p) => p.id === active)?.price} per gallon = ${
                pts.find((p) => p.id === active)?.cost
              }`
            : "Hover or focus a point to inspect."}
        </div>
      </div>
    </InfographicFigure>
  );
}
