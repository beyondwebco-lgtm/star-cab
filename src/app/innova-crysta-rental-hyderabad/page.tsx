import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { LandingPageTemplate } from "@/components/sections/LandingPageTemplate";
import { LANDING_PAGES } from "@/data/landing-pages";
import {
  buildMetadata,
  getBreadcrumbJsonLd,
  getFaqJsonLd,
  getTaxiServiceJsonLd,
} from "@/lib/seo";

const config = LANDING_PAGES["innova-crysta-rental-hyderabad"];

export const metadata: Metadata = buildMetadata({
  title: config.metaTitle,
  description: config.metaDescription,
  path: `/${config.slug}`,
  keywords: config.keywords,
  ogImage: config.ogImage,
});

export default function InnovaCrystaRentalHyderabadPage() {
  return (
    <>
      <JsonLd
        data={[
          getTaxiServiceJsonLd({
            name: config.metaTitle,
            description: config.metaDescription,
            path: `/${config.slug}`,
            serviceType: config.serviceType,
          }),
          getBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: config.breadcrumbLabel, path: `/${config.slug}` },
          ]),
          getFaqJsonLd(config.faqs),
        ]}
      />
      <LandingPageTemplate config={config} />
    </>
  );
}
