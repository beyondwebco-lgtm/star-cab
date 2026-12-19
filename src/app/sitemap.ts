import type { MetadataRoute } from "next";
import { BUSINESS } from "@/data/business";
import { LANDING_PAGE_SLUGS } from "@/data/landing-pages";

const CORE_ROUTES = [
  "",
  "/about",
  "/fleet",
  "/fleet/sedans",
  "/fleet/suvs",
  "/fleet/luxury-cars",
  "/fleet/tempo-travellers",
  "/fleet/buses",
  "/services",
  "/wedding-transportation-hyderabad",
  "/self-drive",
  "/gallery",
  "/contact",
  "/privacy-policy",
  "/terms-and-conditions",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = BUSINESS.siteUrl;
  const now = new Date();

  const landingRoutes = LANDING_PAGE_SLUGS.map((slug) => `/${slug}`);
  const allRoutes = [...CORE_ROUTES, ...landingRoutes];

  return allRoutes.map((route) => {
    const isHome = route === "";
    const isFleet = route.startsWith("/fleet");
    const isLanding =
      landingRoutes.includes(route) ||
      route === "/wedding-transportation-hyderabad";
    const isLegal =
      route === "/privacy-policy" || route === "/terms-and-conditions";

    return {
      url: `${baseUrl}${route}`,
      lastModified: now,
      changeFrequency: isHome || isFleet || isLanding ? "weekly" : "monthly",
      priority: isHome
        ? 1.0
        : isFleet || isLanding
        ? 0.9
        : isLegal
        ? 0.4
        : 0.8,
    };
  });
}
