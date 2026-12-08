import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WeddingEventSection } from "@/components/sections/WeddingEventSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Travel & Rental Services in Hyderabad | Weddings, Airport, Outstation & Corporate",
  description:
    "Explore Star Cab's services in Alwal & Hyderabad: local car rentals, outstation trips, airport transfers, corporate travel, weddings, self-drive, Tempo Travellers & luxury buses.",
  path: "/services",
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
