import Link from "next/link";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { Callout } from "@/components/ui";
import { SITE_CONFIG, getCanonicalUrl } from "@/lib/seo/site";

export interface LegalSection {
  id: string;
  title: string;
  content: React.ReactNode;
}

export interface LegalPageLayoutProps {
  title: string;
  path: string;
  shortVersion: string;
  sections: ReadonlyArray<LegalSection>;
  extraJsonLd?: Record<string, unknown>;
}

const RELATED_LEGAL_LINKS = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-of-use", label: "Terms of Use" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/cookie-policy", label: "Cookie Policy" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/methodology", label: "Methodology" },
  { href: "/editorial-policy", label: "Editorial Policy" },
] as const;

export function LegalPageLayout({
  title,
  path,
  shortVersion,
  sections,
  extraJsonLd,
}: LegalPageLayoutProps) {
  const homeUrl = getCanonicalUrl("/");
  const pageUrl = getCanonicalUrl(path);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: SITE_CONFIG.siteName,
        item: homeUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: title,
        item: pageUrl,
      },
    ],
  };

  const jsonLdPayload = extraJsonLd ? [breadcrumbJsonLd, extraJsonLd] : breadcrumbJsonLd;

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--paper)] text-[var(--ink)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPayload) }}
      />
      <Header />

      <main id="top" className="container-app py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,720px)_1fr]">
          {/* Main reading column (~720px) */}
          <article className="min-w-0 max-w-[720px] space-y-8">
            <nav aria-label="Breadcrumb" className="no-print text-xs text-[var(--muted)]">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li>
                  <Link href="/" className="hover:text-[var(--accent)]">
                    {SITE_CONFIG.siteName}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="font-semibold text-[var(--ink)]">
                  {title}
                </li>
              </ol>
            </nav>

            <header className="space-y-2 border-b border-[var(--line)] pb-6">
              <h1 className="font-heading text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl">
                {title}
              </h1>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                Last updated: {SITE_CONFIG.lastUpdated}
              </p>
            </header>

            <Callout variant="note" title="The short version">
              {shortVersion}
            </Callout>

            {/* Mobile "On this page" */}
            <nav
              aria-label="On this page"
              className="no-print rounded-[var(--r-panel)] border border-[var(--line)] bg-[var(--surface)] p-4 lg:hidden"
            >
              <div className="font-mono mb-2 text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                On this page
              </div>
              <ul className="space-y-1.5 text-sm">
                {sections.map((sec, idx) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="text-[var(--ink-2)] hover:text-[var(--accent)]"
                    >
                      <span className="font-mono me-2 text-xs text-[var(--muted)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      {sec.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Numbered sections */}
            <div className="space-y-8">
              {sections.map((sec, idx) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-24 space-y-3 border-t border-[var(--line)] pt-6 first:border-t-0 first:pt-0"
                >
                  <h2 className="font-heading flex items-baseline gap-2.5 text-xl font-bold text-[var(--ink)] sm:text-2xl">
                    <span className="font-mono text-sm font-bold text-[var(--accent)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{sec.title}</span>
                  </h2>
                  <div className="space-y-3 text-sm leading-relaxed text-[var(--ink-2)] sm:text-base">
                    {sec.content}
                  </div>
                </section>
              ))}
            </div>

            {/* Links to other legal & trust pages */}
            <nav
              aria-label="Legal and trust pages"
              className="no-print border-t border-[var(--line)] pt-6"
            >
              <div className="font-mono mb-3 text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                Other legal and site pages
              </div>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {RELATED_LEGAL_LINKS.filter((l) => l.href !== path).map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="font-semibold text-[var(--accent)] underline underline-offset-2 hover:text-[var(--accent-hover)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </article>

          {/* Desktop sticky "On this page" */}
          <aside className="no-print hidden lg:block">
            <nav
              aria-label="On this page"
              className="sticky top-24 rounded-[var(--r-panel)] border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-card)]"
            >
              <div className="font-mono mb-3 text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                On this page
              </div>
              <ul className="space-y-2 text-sm">
                {sections.map((sec, idx) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="flex items-baseline gap-2 text-[var(--ink-2)] transition hover:text-[var(--accent)]"
                    >
                      <span className="font-mono text-xs text-[var(--muted)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{sec.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
