import Link from "next/link";
import { SITE_CONFIG } from "@/lib/seo/site";

export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--surface)] py-12">
      <div className="container-app">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2">
            <div className="font-heading text-lg font-extrabold text-[var(--ink)]">
              {SITE_CONFIG.name}
            </div>
            <p className="text-xs leading-relaxed text-[var(--muted)]">
              Free client-side fuel cost, fuel consumption, trip budget, tank range, and vehicle
              comparison calculators.
            </p>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--ink)]">
              Calculators
            </div>
            <ul className="space-y-1.5 text-xs text-[var(--muted)]">
              <li>
                <Link href="/" className="hover:text-[var(--accent)]">
                  Fuel Cost Calculator
                </Link>
              </li>
              <li>
                <Link href="/fuel-consumption-calculator" className="hover:text-[var(--accent)]">
                  Fuel Consumption Calculator
                </Link>
              </li>
              <li>
                <Link href="/fuel-consumption-calculator#trip-cost" className="hover:text-[var(--accent)]">
                  Trip Cost
                </Link>
              </li>
              <li>
                <Link href="/fuel-consumption-calculator#fuel-range" className="hover:text-[var(--accent)]">
                  Fuel Range
                </Link>
              </li>
              <li>
                <Link href="/fuel-consumption-calculator#compare-cars" className="hover:text-[var(--accent)]">
                  Compare Cars
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--ink)]">
              Resources
            </div>
            <ul className="space-y-1.5 text-xs text-[var(--muted)]">
              <li>
                <a href="#guide" className="hover:text-[var(--accent)]">
                  Formulas &amp; Guide
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[var(--accent)]">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#top" className="hover:text-[var(--accent)]">
                  Back to top
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--ink)]">
              Privacy &amp; Disclaimer
            </div>
            <p className="text-xs leading-relaxed text-[var(--muted)]">
              Estimates only. Real consumption depends on driving conditions, traffic, and vehicle
              load. Calculations run locally in your browser; nothing is stored or sent.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] pt-6 text-xs text-[var(--muted)]">
          <span>© 2026 {SITE_CONFIG.name}. All rights reserved.</span>
          <span>Updated {SITE_CONFIG.lastUpdated}</span>
        </div>
      </div>
    </footer>
  );
}
