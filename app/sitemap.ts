import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { ALL_SITEMAP_ROUTES } from "@/lib/tools";
import { GUIDES } from "@/lib/guides";

const LAST_MODIFIED = new Date("2027-01-01T00:00:00.000Z");
const LEGAL = ["/about", "/privacy-policy", "/terms", "/contact", "/disclaimer", "/cookie-policy"];

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [...ALL_SITEMAP_ROUTES, "/guides", "/faq", ...GUIDES.map((g) => `/guides/${g.slug}`)];
  return [...new Set(routes)].map((route) => {
    const isHome = route === "/";
    const isLegal = LEGAL.includes(route);
    const guide = GUIDES.find((g) => route === `/guides/${g.slug}`);
    return {
      url: `${SITE_URL}${route === "/" ? "" : route}`,
      lastModified: guide ? new Date(`${guide.updated}T00:00:00.000Z`) : LAST_MODIFIED,
      changeFrequency: isLegal ? "monthly" : "weekly",
      priority: isHome ? 1.0 : isLegal ? 0.4 : route.startsWith("/guides") ? 0.7 : 0.9,
    };
  });
}
