import type { MetadataRoute } from "next";
import { SITE_CONFIG, getCanonicalUrl } from "@/lib/seo/site";

export const dynamic = "force-static";

const ROUTES = [
  { path: "/", priority: 1.0 },
  { path: "/fuel-consumption-calculator", priority: 0.9 },
  { path: "/about", priority: 0.6 },
  { path: "/contact", priority: 0.5 },
  { path: "/methodology", priority: 0.6 },
  { path: "/editorial-policy", priority: 0.5 },
  { path: "/privacy-policy", priority: 0.4 },
  { path: "/terms-of-use", priority: 0.4 },
  { path: "/disclaimer", priority: 0.4 },
  { path: "/cookie-policy", priority: 0.4 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: getCanonicalUrl(route.path),
    lastModified: SITE_CONFIG.lastUpdated,
    changeFrequency: "monthly",
    priority: route.priority,
  }));
}
