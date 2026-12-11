const rawSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://fuelmetric.app")
  .trim()
  .replace(/\/+$/, "");
const rawContactEmail = (
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "infocodicee@gmail.com"
).trim();

// Indexing is controlled by NEXT_PUBLIC_ALLOW_INDEXING=true (production)
// Defaults to false (noindex, nofollow) on staging/preview.
export const ALLOW_INDEXING = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

if (!rawContactEmail && typeof window === "undefined") {
  console.warn(
    "[site-config] NEXT_PUBLIC_CONTACT_EMAIL is not set. Contact sections will display 'Contact details are coming soon.'",
  );
}

export const SITE_CONFIG = {
  name: "Fuel Cost Calculator",
  siteName: "Fuel Cost Calculator",
  operator: "Jeffery",
  url: rawSiteUrl,
  contactEmail: rawContactEmail,
  tagline: "Estimate trip fuel cost, gas budget distance, and fill-up cost in your browser.",
  lastUpdated: "2026-12-10",
  lastUpdatedFormatted: "December 10, 2026",
  ogImage: `${rawSiteUrl}/images/og-fuel-cost.jpg`,
} as const;

export function getCanonicalUrl(path: string): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_CONFIG.url}${cleanPath}`;
}
