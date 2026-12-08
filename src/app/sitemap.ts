import type { MetadataRoute } from "next";
import { BUSINESS } from "@/data/business";

const ROUTES = [
  "",
  "/about",
  "/fleet",
  "/fleet/sedans",
  "/fleet/suvs",
  "/fleet/luxury-cars",
  "/fleet/tempo-travellers",
  "/fleet/buses",
  "/services",
  "/self-drive",
  "/gallery",
  "/contact",
  "/privacy-policy",
  "/terms-and-conditions",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = BUSINESS.siteUrl || "https://example.com";
  const now = new Date();

  return ROUTES.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route.startsWith("/fleet") ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/fleet") ? 0.9 : 0.8,
  }));
}
