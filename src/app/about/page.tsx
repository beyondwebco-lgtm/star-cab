import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Us | Star Cab's — Established 2016 in Alwal, Hyderabad",
  description:
    "Founded on 6th August 2016 by K. Srikanth Goud, Star Cab's brings 10+ years of trusted car rentals, luxury travel, self-drive cars, and bus rentals in Alwal, Hyderabad.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />
      <PageHero
        eyebrow="Our Story & Heritage"
        title="Driven by Trust."
        accentWord="Defined by Comfort."
        description="Over a decade of professional travel and vehicle rental services from Alwal, Secunderabad, serving individuals, families, corporate teams, and milestone celebrations."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
      />
      <AboutSection />
      <WhyChooseSection />
      <ContactSection />
    </>
  );
}
