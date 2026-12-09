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
    "Star Cabs Secunderabad",
  ];

  const canonical = new URL(path, BUSINESS.siteUrl).toString();

  return {
    title,
    description,
    keywords: Array.from(new Set([...defaultKeywords, ...keywords])),
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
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
}

export function getLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "AutoRental"],
    name: BUSINESS.name,
    alternateName: BUSINESS.alternateName,
    description:
      "Premium car rentals, luxury chauffeur-driven vehicles, self-drive cars, tempo travellers, and 21+1 to 50-seater luxury buses in Alwal, Bolarum, Secunderabad, and Hyderabad.",
    foundingDate: "2016-08-06",
    founder: {
      "@type": "Person",
      name: BUSINESS.founder,
    },
    telephone: "+91-98665-96584",
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+91-98665-96584",
        contactType: "reservations",
        areaServed: "IN",
        availableLanguage: ["English", "Telugu", "Hindi"],
      },
      {
        "@type": "ContactPoint",
        telephone: "+91-70139-62181",
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["English", "Telugu", "Hindi"],
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plot No. 25, Banjara Village Colony, Risalabazar",
      addressLocality: "Secunderabad",
      addressRegion: "Telangana",
      postalCode: "500010",
      addressCountry: "IN",
    },
    hasMap: BUSINESS.mapsQueryUrl,
    sameAs: [BUSINESS.mapsQueryUrl],
    areaServed: [
      { "@type": "City", name: "Alwal" },
      { "@type": "City", name: "Bolarum" },
      { "@type": "City", name: "Secunderabad" },
      { "@type": "City", name: "Hyderabad" },
      { "@type": "State", name: "Telangana" },
    ],
    url: BUSINESS.siteUrl,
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
      telephone: "+91-98665-96584",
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

export function getTaxiServiceJsonLd(options: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  areaServed?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    name: options.name,
    description: options.description,
    serviceType: options.serviceType,
    url: new URL(options.path, BUSINESS.siteUrl).toString(),
    provider: {
      "@type": "LocalBusiness",
      name: BUSINESS.name,
      telephone: "+91-98665-96584",
      url: BUSINESS.siteUrl,
    },
    areaServed: (options.areaServed || ["Hyderabad", "Secunderabad", "Alwal", "Telangana"]).map(
      (city) => ({ "@type": "City", name: city })
    ),
  };
}

export function getFaqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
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
      item: new URL(item.path, BUSINESS.siteUrl).toString(),
    })),
  };
}
