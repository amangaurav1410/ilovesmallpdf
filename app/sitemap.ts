import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { ALL_SITEMAP_ROUTES } from "@/lib/tools";

const LAST_MODIFIED = new Date("2026-12-24T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return ALL_SITEMAP_ROUTES.map((route) => {
    const isHome = route === "/";
    const isLegal = ["/about", "/privacy-policy", "/terms", "/contact"].includes(route);
    return {
      url: `${SITE_URL}${route === "/" ? "" : route}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: isHome ? "weekly" : isLegal ? "monthly" : "weekly",
      priority: isHome ? 1.0 : isLegal ? 0.4 : 0.9,
    };
  });
}
