import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ContactSection } from "@/components/sections/ContactSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact & Booking Enquiry | Star Cab's Alwal, Secunderabad, Hyderabad",
  description:
    "Contact Star Cab's at +91 98665 96584 or visit Plot No. 25, Banjara Village Colony, Risalabazar, Secunderabad – 500010, Telangana. Submit a WhatsApp booking enquiry today.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <PageHero
        eyebrow="Direct Reservations"
        title="Let's Get Your"
        accentWord="Journey Started."
        description="Connect with Star Cab's in Alwal, Secunderabad by phone or WhatsApp, or complete our structured enquiry form for prompt pricing and availability confirmation."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
      />
      <ContactSection />
      <FaqSection />
    </>
  );
}
