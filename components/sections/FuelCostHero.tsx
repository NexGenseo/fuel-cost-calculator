import Link from "next/link";
import { ArrowRight, Calculator, Car, Coins, Gauge, Lock } from "lucide-react";
import { SITE_CONFIG } from "@/lib/seo/site";

export function FuelCostHero() {
  return (
    <section id="top" className="container-app pb-4 pt-4 sm:pb-6 sm:pt-10">
      <div className="grid items-center gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        {/* Left: Exact same structure as Hero.tsx, updated text & CTAs for Fuel Cost */}
        <div className="space-y-4">
          <div className="space-y-2">
            <h1 className="font-heading text-[clamp(2.4rem,5vw,3.6rem)] font-extrabold leading-[1.05] tracking-tight text-[var(--ink)]">
              <span className="inline-flex flex-wrap items-center gap-3">
                <span>Fuel Cost</span>
                <span className="inline-flex items-center gap-1.5 rounded-[var(--r-pill)] bg-[var(--accent)] px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[var(--accent-ink)] shadow-sm sm:text-sm">
                  <Calculator className="h-4 w-4" aria-hidden="true" />
                  Calculator
                </span>
              </span>
            </h1>

            <p className="text-base font-bold text-[var(--ink)] sm:text-lg">
              Drive Cost, Gas Budget &amp; Fill-Up Estimate
            </p>
          </div>

          <p className="max-w-xl text-sm leading-relaxed text-[var(--ink-2)] sm:text-base">
            Find the fuel cost of any drive, how far your money will go, and what a fill-up costs.
            Auto-tuned to your units and currency, running locally in your browser.
          </p>

          <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <a
              href="#calculator"
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[var(--r-pill)] bg-[var(--accent)] px-6 py-2.5 text-sm font-bold text-[var(--accent-ink)] shadow-[var(--shadow-pop)] transition hover:-translate-y-px hover:bg-[var(--accent-hover)] sm:w-auto"
            >
              Calculate now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/fuel-consumption-calculator"
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[var(--r-pill)] border border-[var(--line)] bg-[var(--surface-2)] px-5 py-2.5 text-sm font-bold text-[var(--accent)] transition hover:-translate-y-px hover:border-[var(--accent)] sm:w-auto"
            >
              <Gauge className="h-4 w-4" aria-hidden="true" />
              Fuel consumption
            </Link>
          </div>
        </div>

        {/* Right: Exact same hero car image card */}
        <div className="flex justify-center lg:justify-end">
          <div className="group relative w-full max-w-[480px] overflow-hidden rounded-[24px] border border-[var(--line)] bg-[#ffffff] shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-pop)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hero-car.webp"
              alt="White sedan car with fuel efficiency and cost trend icons"
              width={960}
              height={640}
              fetchPriority="high"
              className="aspect-[3/2] h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>

      {/* Stat & Methodology Strip (numbers updated for Fuel Cost homepage) */}
      <div className="mt-6 rounded-[24px] border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-card)] sm:mt-8 sm:px-7 sm:py-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface-2)] text-[var(--accent)]">
              <Gauge className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <div className="text-xs font-bold text-[var(--ink)]">
                How these numbers are calculated:
              </div>
              <a
                href="#guide"
                className="inline-flex items-center gap-1 text-xs font-bold text-[var(--ink)] underline decoration-[var(--accent)] underline-offset-2 hover:text-[var(--accent)]"
              >
                See fuel cost formulas &amp; example tables
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <div className="flex flex-wrap items-center gap-2 pt-0.5 text-xs text-[var(--muted)]">
                <span>
                  Updated: <strong className="text-[var(--ink)]">{SITE_CONFIG.lastUpdated}</strong>
                </span>
                <span className="inline-flex items-center gap-1 rounded-[var(--r-pill)] bg-[var(--surface-2)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--ink)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--good)]" aria-hidden="true" />
                  Local-only
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-[var(--line)] pt-4 sm:grid-cols-4 lg:border-t-0 lg:pt-0">
            <div className="flex items-center gap-2.5 lg:border-s lg:border-[var(--line)] lg:ps-5">
              <Gauge className="h-5 w-5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <div>
                <div className="tabular-nums text-xl font-extrabold leading-none text-[var(--ink)]">
                  3
                </div>
                <div className="mt-0.5 text-xs text-[var(--muted)]">Calculator tabs</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:border-s sm:border-[var(--line)] sm:ps-5">
              <Coins className="h-5 w-5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <div>
                <div className="tabular-nums text-xl font-extrabold leading-none text-[var(--ink)]">
                  14
                </div>
                <div className="mt-0.5 text-xs text-[var(--muted)]">Currencies</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:border-s sm:border-[var(--line)] sm:ps-5">
              <Car className="h-5 w-5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <div>
                <div className="tabular-nums text-xl font-extrabold leading-none text-[var(--ink)]">
                  5
                </div>
                <div className="mt-0.5 text-xs text-[var(--muted)]">Vehicle presets</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:border-s sm:border-[var(--line)] sm:ps-5">
              <Lock className="h-5 w-5 shrink-0 text-[var(--secondary)]" aria-hidden="true" />
              <div>
                <div className="tabular-nums text-xl font-extrabold leading-none text-[var(--ink)]">
                  0
                </div>
                <div className="mt-0.5 text-xs text-[var(--muted)]">Data stored</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
