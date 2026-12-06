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
    <header className="sticky top-0 z-40 w-full">
      {/* Subtle top-edge lavender strip connecting both wings */}
      <div className="h-1.5 w-full bg-[var(--surface-2)]" aria-hidden="true" />

      <div className="flex w-full items-start justify-between">
        {/* Left curved wing (docked top-left, rounded bottom-right) */}
        <div className="rounded-br-[28px] border-b border-e border-[var(--line)] bg-[var(--surface)] ps-4 pe-6 py-3 shadow-[0_6px_22px_rgba(108,59,244,0.10)] sm:ps-6 sm:pe-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-[var(--ink)] no-underline transition hover:opacity-90"
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect width="24" height="24" rx="8" fill="var(--accent)" />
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
            <span className="font-heading text-base font-extrabold tracking-tight sm:text-lg">
              {SITE_CONFIG.name}
            </span>
          </Link>
        </div>

        {/* Right curved wing (docked top-right, rounded bottom-left) */}
        <div className="flex items-center gap-3 rounded-bl-[28px] border-b border-s border-[var(--line)] bg-[var(--surface)] ps-6 pe-4 py-2.5 shadow-[0_6px_22px_rgba(108,59,244,0.10)] sm:ps-8 sm:pe-6">
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) =>
              link.href.startsWith("#") ? (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-[var(--r-pill)] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wide text-[var(--ink)] transition hover:bg-[var(--surface-2)] hover:text-[var(--accent)]"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={link.active ? "page" : undefined}
                  className={`rounded-[var(--r-pill)] px-4 py-1.5 text-xs font-extrabold uppercase tracking-wide transition ${
                    link.active
                      ? "bg-[var(--accent)] text-[var(--accent-ink)] shadow-sm"
                      : "text-[var(--ink)] hover:bg-[var(--surface-2)] hover:text-[var(--accent)]"
                  }`}
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>

          <span className="hidden h-5 w-px bg-[var(--line)] lg:block" aria-hidden="true" />

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-[var(--r-pill)] border border-[var(--line)] bg-[var(--surface-2)]/70 px-3 text-xs font-bold text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            {theme === "dark" ? (
              <>
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[var(--r-pill)] border border-[var(--line)] bg-[var(--surface-2)]/70 text-[var(--ink)] transition hover:border-[var(--accent)] lg:hidden"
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
          className="border-b border-[var(--line)] bg-[var(--surface)] px-4 py-3 shadow-[var(--shadow-card)] lg:hidden"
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
                        ? "bg-[var(--accent)] text-[var(--accent-ink)]"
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
