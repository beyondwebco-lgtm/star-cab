import type { MetadataRoute } from "next";
import { BUSINESS } from "@/data/business";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = BUSINESS.siteUrl || "https://example.com";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
