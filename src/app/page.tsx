import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { CarMarquee } from "@/components/sections/CarMarquee";
import { QuickBookingSection } from "@/components/sections/QuickBookingSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { FleetCatalogueSection } from "@/components/sections/FleetCatalogueSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { LuxuryShowcaseSection } from "@/components/sections/LuxuryShowcaseSection";
import { WeddingEventSection } from "@/components/sections/WeddingEventSection";
import { TestimonialsCarousel } from "@/components/sections/TestimonialsCarousel";
import { GoogleReviewsMarquee } from "@/components/sections/GoogleReviewsMarquee";
import { CustomerReviewsMarquee } from "@/components/sections/CustomerReviewsMarquee";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalBookingCtaSection } from "@/components/sections/FinalBookingCtaSection";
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
      {/* 2. Interactive Hero Vehicle Carousel */}
      <HeroSection />
      {/* Car Marquee Strip */}
      <CarMarquee />
      {/* 3. Quick Booking Enquiry Form */}
      <QuickBookingSection />
      {/* 4. About Star Cab's */}
      <AboutSection compact />
      {/* 5. Explore Our Fleet */}
      <FleetCatalogueSection compactHome />
      {/* 6. Transportation Services */}
      <ServicesSection />
      {/* 7. Why Choose Star Cab's */}
      <WhyChooseSection />
      {/* 8. Luxury and Wedding Transportation */}
      <LuxuryShowcaseSection />
      <WeddingEventSection />
      {/* 9. Customer Testimonials & Google Reviews (hidden until verified reviews are provided) */}
      <TestimonialsCarousel />
      <GoogleReviewsMarquee />
      <CustomerReviewsMarquee />
      {/* 10. Frequently Asked Questions */}
      <FaqSection />
      {/* 11. Final Booking CTA */}
      <FinalBookingCtaSection />
      {/* 12. Contact Information (followed by Footer in RootLayout) */}
      <ContactSection />
    </>
  );
}
