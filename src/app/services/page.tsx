import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WeddingEventSection } from "@/components/sections/WeddingEventSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Cab, Bus & Tempo Traveller Services in Hyderabad | Star Cabs",
  description:
    "Explore Star Cabs' full transport services: 24/7 airport taxis, corporate rentals, wedding transportation, outstation cabs & mini-buses across Hyderabad & Secunderabad.",
  path: "/services",
  absoluteTitle: true,
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <PageHero
        eyebrow="Comprehensive Mobility"
        title="The Right Ride for"
        accentWord="Every Occasion."
        description="Tailored car, luxury vehicle, Tempo Traveller, and coach transportation services designed for individuals, families, corporate teams, and milestone celebrations."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
      />
      <ServicesSection />
      <WeddingEventSection />
      <ContactSection />
    </>
  );
}
