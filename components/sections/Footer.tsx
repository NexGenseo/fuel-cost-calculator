import Link from "next/link";
import { SITE_CONFIG } from "@/lib/seo/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--surface)] py-12">
      <div className="container-app">
        <nav aria-label="Footer">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand Column */}
            <div className="space-y-3">
              <Link
                href="/"
                className="inline-flex items-center gap-2 font-heading text-base font-extrabold text-[var(--ink)] no-underline hover:text-[var(--accent)]"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <rect width="24" height="24" rx="7" fill="var(--accent)" />
                  <path
                    d="M6.5 15.5a5.5 5.5 0 1 1 11 0"
                    stroke="var(--accent-ink)"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M12 12l3.2-3.2"
                    stroke="var(--secondary)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <circle cx="12" cy="12" r="1.6" fill="var(--accent-ink)" />
                </svg>
                <span>{SITE_CONFIG.siteName}</span>
              </Link>
              <p className="text-sm leading-relaxed text-[var(--ink-2)]">
                Free browser-based calculators for trip fuel cost, gas budget distance, and fill-up
                estimates.
              </p>
              <div className="space-y-1 text-xs text-[var(--ink-2)]">
                <p>
                  Created by{" "}
                  <Link
                    href="/about"
                    className="font-semibold text-[var(--ink)] underline underline-offset-2 hover:text-[var(--accent)]"
                  >
                    {SITE_CONFIG.operator}
                  </Link>
                </p>
                <p>Last reviewed: {SITE_CONFIG.lastUpdatedFormatted}</p>
              </div>
            </div>

            {/* Calculators Column */}
            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--ink)]">
                Calculators
              </p>
              <ul className="space-y-1.5 text-sm text-[var(--ink-2)]">
                <li>
                  <Link
                    href="/"
                    className="inline-block py-0.5 hover:text-[var(--accent)] hover:underline"
                  >
                    Fuel Cost Calculator
                  </Link>
                </li>
                <li>
                  <Link
                    href="/fuel-consumption-calculator"
                    className="inline-block py-0.5 hover:text-[var(--accent)] hover:underline"
                  >
                    Fuel Consumption Calculator
                  </Link>
                </li>
              </ul>
            </div>

            {/* Learn Column */}
            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--ink)]">Learn</p>
              <ul className="space-y-1.5 text-sm text-[var(--ink-2)]">
                <li>
                  <Link
                    href="/#formula"
                    className="inline-block py-0.5 hover:text-[var(--accent)] hover:underline"
                  >
                    Fuel cost formula
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#units"
                    className="inline-block py-0.5 hover:text-[var(--accent)] hover:underline"
                  >
                    Fuel economy units
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#real-mpg"
                    className="inline-block py-0.5 hover:text-[var(--accent)] hover:underline"
                  >
                    Measure your real MPG
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#faq"
                    className="inline-block py-0.5 hover:text-[var(--accent)] hover:underline"
                  >
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            {/* About this site Column */}
            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--ink)]">
                About this site
              </p>
              <ul className="space-y-1.5 text-sm text-[var(--ink-2)]">
                <li>
                  <Link
                    href="/about"
                    className="inline-block py-0.5 hover:text-[var(--accent)] hover:underline"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="inline-block py-0.5 hover:text-[var(--accent)] hover:underline"
                  >
                    Contact
                  </Link>
                </li>
                <li>
                  <Link
                    href="/methodology"
                    className="inline-block py-0.5 hover:text-[var(--accent)] hover:underline"
                  >
                    Methodology
                  </Link>
                </li>
                <li>
                  <Link
                    href="/editorial-policy"
                    className="inline-block py-0.5 hover:text-[var(--accent)] hover:underline"
                  >
                    Editorial Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        {/* Bottom bar */}
        <div className="mt-8 space-y-2 border-t border-[var(--line)] pt-6 text-xs text-[var(--ink-2)]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p>&copy; {currentYear} {SITE_CONFIG.siteName}</p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/privacy-policy" className="hover:text-[var(--accent)] hover:underline">
                Privacy
              </Link>
              <Link href="/terms-of-use" className="hover:text-[var(--accent)] hover:underline">
                Terms
              </Link>
              <Link href="/disclaimer" className="hover:text-[var(--accent)] hover:underline">
                Disclaimer
              </Link>
            </div>
          </div>
          <p>
            Estimates only. Real consumption depends on driving conditions, traffic, and vehicle
            load. Calculations run locally in your browser; nothing is stored or sent.
          </p>
        </div>
      </div>
    </footer>
  );
}
