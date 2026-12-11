"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { SITE_CONFIG } from "@/lib/seo/site";

const LEGAL_LINKS = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/methodology", label: "Methodology" },
  { href: "/editorial-policy", label: "Editorial Policy" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-of-use", label: "Terms of Use" },
  { href: "/disclaimer", label: "Disclaimer" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [theme, setTheme] = React.useState<"dark" | "light">("light");
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [legalOpen, setLegalOpen] = React.useState(false);
  const [pastCalculator, setPastCalculator] = React.useState(false);
  const legalDropdownRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const stored = window.localStorage.getItem("fm-theme");
    if (stored === "dark" || stored === "light") {
      setTheme(stored);
      document.documentElement.setAttribute("data-theme", stored);
      return;
    }
    const initial = "light";
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);
  }, []);

  React.useEffect(() => {
    const checkScroll = () => {
      const calcEl = document.getElementById("calculator");
      if (!calcEl) {
        setPastCalculator(false);
        return;
      }
      const rect = calcEl.getBoundingClientRect();
      setPastCalculator(rect.bottom < 64);
    };

    checkScroll();
    window.addEventListener("scroll", checkScroll, { passive: true });
    return () => window.removeEventListener("scroll", checkScroll);
  }, [pathname]);

  React.useEffect(() => {
    if (!legalOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (legalDropdownRef.current && !legalDropdownRef.current.contains(e.target as Node)) {
        setLegalOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLegalOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [legalOpen]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    window.localStorage.setItem("fm-theme", next);
  };

  const pageLinks = [
    { href: "/", label: "Fuel Cost", active: pathname === "/", newTab: false },
    {
      href: "/fuel-consumption-calculator",
      label: "Fuel Consumption",
      active: pathname === "/fuel-consumption-calculator",
      newTab: true,
    },
  ];

  const hasLocalSections = pathname === "/" || pathname === "/fuel-consumption-calculator";
  const sectionLinks = [
    { href: hasLocalSections ? "#guide" : "/#guide", label: "Guide" },
    { href: hasLocalSections ? "#faq" : "/#faq", label: "FAQ" },
  ];

  const isLegalActive = LEGAL_LINKS.some((l) => pathname === l.href);
  const calcAnchor = pathname === "/" ? "#calculator" : "/#calculator";
  const focusRingClass =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]";

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[var(--line)] bg-[var(--surface)]">
      <div className="container-app flex h-16 items-center justify-between gap-2 sm:gap-4">
        {/* Brand */}
        <Link
          href="/"
          className={`inline-flex min-h-[44px] min-w-0 items-center gap-2 rounded-[var(--r-pill)] px-1.5 py-1 text-[var(--ink)] no-underline transition hover:text-[var(--accent)] ${focusRingClass}`}
        >
          <svg
            width="22"
            height="22"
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
          <span className="truncate font-heading text-sm font-extrabold tracking-tight sm:text-base">
            {SITE_CONFIG.name}
          </span>
        </Link>

        {/* Desktop Nav + Compact Calculator button + Dark toggle + Mobile Menu button */}
        <div className="flex shrink-0 items-center gap-2">
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {pageLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                target={link.newTab ? "_blank" : undefined}
                rel={link.newTab ? "noopener noreferrer" : undefined}
                aria-current={link.active ? "page" : undefined}
                className={`inline-flex min-h-[38px] items-center rounded-[var(--r-pill)] px-3.5 py-1.5 text-sm font-semibold transition ${focusRingClass} ${
                  link.active
                    ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                    : "text-[var(--ink-2)] hover:bg-[var(--surface-2)] hover:text-[var(--accent)]"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <span aria-hidden="true" className="mx-1.5 h-4 w-px bg-[var(--line)]" />

            {sectionLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`inline-flex min-h-[38px] items-center rounded-[var(--r-control)] px-2.5 py-1.5 text-sm font-semibold text-[var(--ink-2)] transition hover:bg-[var(--surface-2)] hover:text-[var(--accent)] ${focusRingClass}`}
              >
                {link.label}
              </a>
            ))}

            {/* Legal & Info dropdown */}
            <div ref={legalDropdownRef} className="relative">
              <button
                type="button"
                aria-expanded={legalOpen}
                aria-controls="header-legal-menu"
                onClick={() => setLegalOpen((o) => !o)}
                className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1 rounded-[var(--r-pill)] px-3 py-1.5 text-sm font-semibold transition ${focusRingClass} ${
                  isLegalActive
                    ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                    : "text-[var(--ink-2)] hover:bg-[var(--surface-2)] hover:text-[var(--accent)]"
                }`}
              >
                <span>Legal &amp; Info</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${legalOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>

              {legalOpen ? (
                <div
                  id="header-legal-menu"
                  className="absolute right-0 top-full z-50 mt-2 w-52 rounded-[12px] border border-[var(--line)] bg-[var(--surface)] p-1.5 shadow-[var(--shadow-card)]"
                >
                  <ul className="space-y-0.5">
                    {LEGAL_LINKS.map((item) => {
                      const active = pathname === item.href;
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            aria-current={active ? "page" : undefined}
                            onClick={() => setLegalOpen(false)}
                            className={`flex min-h-[38px] items-center rounded-[8px] px-3 py-1.5 text-sm font-medium transition ${focusRingClass} ${
                              active
                                ? "bg-[var(--accent)] font-semibold text-[var(--accent-ink)]"
                                : "text-[var(--ink-2)] hover:bg-[var(--surface-2)] hover:text-[var(--accent)]"
                            }`}
                          >
                            {item.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ) : null}
            </div>
          </nav>

          {pastCalculator ? (
            <a
              href={calcAnchor}
              className={`hidden min-h-[38px] items-center gap-1 rounded-[var(--r-pill)] border border-[var(--accent)] bg-[var(--surface-2)] px-3 py-1.5 text-xs font-bold text-[var(--accent)] transition hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] sm:inline-flex ${focusRingClass}`}
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Calculator</span>
            </a>
          ) : null}

          <button
            type="button"
            onClick={toggleTheme}
            aria-pressed={theme === "dark"}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--r-pill)] border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] transition hover:bg-[var(--surface-2)] hover:text-[var(--accent)] md:h-10 md:w-10 ${focusRingClass}`}
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--r-pill)] border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] transition hover:bg-[var(--surface-2)] md:hidden ${focusRingClass}`}
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-[var(--line)] bg-[var(--surface)] px-4 py-3 shadow-[var(--shadow-card)] md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {pageLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  target={link.newTab ? "_blank" : undefined}
                  rel={link.newTab ? "noopener noreferrer" : undefined}
                  aria-current={link.active ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-[var(--r-pill)] px-4 py-2 text-sm font-semibold ${focusRingClass} ${
                    link.active
                      ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                      : "text-[var(--ink-2)] hover:bg-[var(--surface-2)] hover:text-[var(--accent)]"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li aria-hidden="true" className="my-1 border-t border-[var(--line)]" />
            {sectionLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-[var(--r-control)] px-4 py-2 text-sm font-semibold text-[var(--ink-2)] hover:bg-[var(--surface-2)] hover:text-[var(--accent)] ${focusRingClass}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            {pastCalculator ? (
              <li>
                <a
                  href={calcAnchor}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-[44px] items-center gap-2 rounded-[var(--r-control)] px-4 py-2 text-sm font-semibold text-[var(--accent)] hover:bg-[var(--surface-2)] ${focusRingClass}`}
                >
                  <ArrowUp className="h-4 w-4" aria-hidden="true" />
                  <span>Calculator</span>
                </a>
              </li>
            ) : null}

            <li aria-hidden="true" className="my-1 border-t border-[var(--line)]" />
            <li className="px-4 pt-1 text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
              Legal &amp; Info
            </li>
            {LEGAL_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-[44px] items-center rounded-[var(--r-control)] px-4 py-2 text-sm font-medium ${focusRingClass} ${
                      active
                        ? "bg-[var(--accent)] font-semibold text-[var(--accent-ink)]"
                        : "text-[var(--ink-2)] hover:bg-[var(--surface-2)] hover:text-[var(--accent)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
