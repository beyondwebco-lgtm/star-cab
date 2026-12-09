import type { Metadata } from "next";
import { BUSINESS } from "@/data/business";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
}

export function buildMetadata({
  title,
  description,
  path,
  keywords = [],
  ogImage = "/images/hero-1.jpg",
}: PageMetadataOptions): Metadata {
  const defaultKeywords = [
    "Car rentals in Alwal",
    "Car rentals in Hyderabad",
    "Luxury car rentals Hyderabad",
    "Self-drive cars in Alwal",
    "Self-drive car rentals Hyderabad",
    "Luxury bus rentals Hyderabad",
    "Tempo Traveller rentals Secunderabad",
    "Wedding car rentals Hyderabad",
    "50-seater bus rentals Hyderabad",
    "Star Cab's Alwal",
  ];

  const baseMetadata: Metadata = {
    title,
    description,
    keywords: Array.from(new Set([...defaultKeywords, ...keywords])),
    openGraph: {
      title,
      description,
      type: "website",
      locale: "en_IN",
      siteName: BUSINESS.name,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 675,
          alt: `${BUSINESS.name} — Premium Car Rentals & Luxury Travel in Hyderabad`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };

  if (BUSINESS.siteUrl) {
    const canonical = new URL(path, BUSINESS.siteUrl).toString();
    baseMetadata.alternates = { canonical };
    if (baseMetadata.openGraph) {
      baseMetadata.openGraph.url = canonical;
    }
  }

  return baseMetadata;
}

export function getLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BUSINESS.name,
    description:
      "Premium car rentals, luxury chauffeur-driven vehicles, self-drive cars, tempo travellers, and 21+1 to 50-seater luxury buses in Alwal, Secunderabad, and Hyderabad.",
    foundingDate: "2016-08-06",
    founder: {
      "@type": "Person",
      name: BUSINESS.founder,
    },
    telephone: "+91-70139-62181",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plot No. 25, Banjara Village Colony, Risalabazar",
      addressLocality: "Secunderabad",
      addressRegion: "Telangana",
      postalCode: "500010",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "City", name: "Alwal" },
      { "@type": "City", name: "Secunderabad" },
      { "@type": "City", name: "Hyderabad" },
      { "@type": "State", name: "Telangana" },
    ],
    ...(BUSINESS.siteUrl ? { url: BUSINESS.siteUrl } : {}),
  };
}

export function getServicesJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Car Rental, Luxury Travel, Self-Drive & Bus Rental Service",
    provider: {
      "@type": "LocalBusiness",
      name: BUSINESS.name,
      telephone: "+91-70139-62181",
    },
    areaServed: {
      "@type": "State",
      name: "Telangana",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Star Cab's Vehicle Fleet",
      itemListElement: [
        { "@type": "OfferCatalog", name: "Sedan Cars" },
        { "@type": "OfferCatalog", name: "SUVs & MPVs" },
        { "@type": "OfferCatalog", name: "Premium Luxury Cars" },
        { "@type": "OfferCatalog", name: "Tempo Travellers (12+1 & 16+1)" },
        { "@type": "OfferCatalog", name: "Luxury Buses (21+1 to 50 Seater)" },
        { "@type": "OfferCatalog", name: "Self-Drive Car Rentals" },
      ],
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function getBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      ...(BUSINESS.siteUrl
        ? { item: new URL(item.path, BUSINESS.siteUrl).toString() }
        : {}),
    })),
  };
}
