import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/seo/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_CONFIG.url}/`,
      lastModified: SITE_CONFIG.lastUpdated,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_CONFIG.url}/fuel-consumption-calculator`,
      lastModified: SITE_CONFIG.lastUpdated,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];
}
