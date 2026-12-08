import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { FleetCatalogueSection } from "@/components/sections/FleetCatalogueSection";
import { LuxuryShowcaseSection } from "@/components/sections/LuxuryShowcaseSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { SelfDriveSection } from "@/components/sections/SelfDriveSection";
import { WeddingEventSection } from "@/components/sections/WeddingEventSection";
import { GroupTravelSection } from "@/components/sections/GroupTravelSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { TestimonialsCarousel } from "@/components/sections/TestimonialsCarousel";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Star Cab's | Car Rentals, Luxury Travel & Bus Rentals in Alwal, Hyderabad",
  description:
    "Established in 2016 in Alwal, Hyderabad. Star Cab's offers sedans, SUVs, BMW, Audi, Jaguar, Mercedes-Benz, Bentley, self-drive cars, Tempo Travellers, and 50-seater luxury buses.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection compact />
      <FleetCatalogueSection />
      <LuxuryShowcaseSection />
      <ServicesSection />
      <SelfDriveSection />
      <WeddingEventSection />
      <GroupTravelSection />
      <WhyChooseSection />
      <TestimonialsCarousel />
      <FaqSection />
      <ContactSection />
    </>
  );
}
