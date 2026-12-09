"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { SITE_CONFIG } from "@/lib/seo/site";

export function Header() {
  const pathname = usePathname();
  const [theme, setTheme] = React.useState<"dark" | "light" | null>(null);
  const [menuOpen, setMenuOpen] = React.useState(false);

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

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    window.localStorage.setItem("fm-theme", next);
  };

  const navLinks = [
    { href: "/", label: "Fuel Cost", active: pathname === "/" },
    {
      href: "/fuel-consumption-calculator",
      label: "Fuel Consumption",
      active: pathname === "/fuel-consumption-calculator",
    },
    { href: "#guide", label: "Guide", active: false },
    { href: "#faq", label: "FAQ", active: false },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[color-mix(in_srgb,var(--paper)_88%,transparent)] backdrop-blur-md">
      <div className="container-app flex h-16 items-center justify-between gap-4">
        {/* Left floating brand pill */}
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--r-pill)] border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 text-[var(--ink)] shadow-[var(--shadow-card)] no-underline transition hover:border-[var(--accent)] sm:gap-2.5 sm:px-4 sm:py-2"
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
          <span className="font-heading text-base font-extrabold tracking-tight">
            {SITE_CONFIG.name}
          </span>
        </Link>

        {/* Right floating nav pill + theme toggle */}
        <div className="flex items-center gap-2">
          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 rounded-[var(--r-pill)] border border-[var(--line)] bg-[var(--surface)] p-1.5 shadow-[var(--shadow-card)] lg:flex"
          >
            {navLinks.map((link) =>
              link.href.startsWith("#") ? (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-[var(--r-pill)] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-[var(--ink-2)] transition hover:bg-[var(--surface-2)] hover:text-[var(--accent)]"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={link.active ? "page" : undefined}
                  className={`rounded-[var(--r-pill)] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide transition ${
                    link.active
                      ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                      : "text-[var(--ink-2)] hover:bg-[var(--surface-2)] hover:text-[var(--accent)]"
                  }`}
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--r-pill)] border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] shadow-[var(--shadow-card)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] sm:h-10 sm:w-10"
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
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--r-pill)] border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] shadow-[var(--shadow-card)] transition hover:border-[var(--accent)] lg:hidden sm:h-10 sm:w-10"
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
          className="border-t border-[var(--line)] bg-[var(--surface)] px-4 py-3 shadow-[var(--shadow-card)] lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                {link.href.startsWith("#") ? (
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-[var(--r-control)] px-3 py-2 text-sm font-bold text-[var(--ink)] hover:bg-[var(--surface-2)] hover:text-[var(--accent)]"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    href={link.href}
                    aria-current={link.active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`block rounded-[var(--r-control)] px-3 py-2 text-sm font-bold ${
                      link.active
                        ? "bg-[var(--surface-2)] text-[var(--accent)]"
                        : "text-[var(--ink)] hover:bg-[var(--surface-2)] hover:text-[var(--accent)]"
                    }`}
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
