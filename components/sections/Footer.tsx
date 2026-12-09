import Link from "next/link";
import { SITE_CONFIG } from "@/lib/seo/site";

export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--surface)] py-12">
      <div className="container-app">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2">
            <div className="font-heading text-lg font-extrabold text-[var(--ink)]">
              {SITE_CONFIG.siteName}
            </div>
            <p className="text-xs leading-relaxed text-[var(--muted)]">
              Free browser-based fuel cost, fuel consumption, gas budget, tank range, and vehicle
              comparison calculators. Operated by {SITE_CONFIG.operator}.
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
                <Link
                  href="/fuel-consumption-calculator#trip-cost"
                  className="hover:text-[var(--accent)]"
                >
                  Trip Cost
                </Link>
              </li>
              <li>
                <Link
                  href="/fuel-consumption-calculator#fuel-range"
                  className="hover:text-[var(--accent)]"
                >
                  Fuel Range
                </Link>
              </li>
              <li>
                <Link
                  href="/fuel-consumption-calculator#compare-cars"
                  className="hover:text-[var(--accent)]"
                >
                  Compare Cars
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--ink)]">
              Site &amp; Trust
            </div>
            <ul className="space-y-1.5 text-xs text-[var(--muted)]">
              <li>
                <Link href="/about" className="hover:text-[var(--accent)]">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[var(--accent)]">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/methodology" className="hover:text-[var(--accent)]">
                  Methodology
                </Link>
              </li>
              <li>
                <Link href="/editorial-policy" className="hover:text-[var(--accent)]">
                  Editorial Policy
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--ink)]">
              Legal
            </div>
            <ul className="space-y-1.5 text-xs text-[var(--muted)]">
              <li>
                <Link href="/privacy-policy" className="hover:text-[var(--accent)]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-use" className="hover:text-[var(--accent)]">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-[var(--accent)]">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="hover:text-[var(--accent)]">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-6 text-xs text-[var(--muted)]">
          <p>
            Estimates only. Real consumption depends on driving conditions, traffic, and vehicle
            load. Calculations run locally in your browser; nothing is stored or sent.{" "}
            <Link
              href="/disclaimer"
              className="font-semibold text-[var(--accent)] underline underline-offset-2"
            >
              Read full disclaimer
            </Link>
            .
          </p>
          <span>Updated {SITE_CONFIG.lastUpdated}</span>
        </div>
      </div>
    </footer>
  );
}
