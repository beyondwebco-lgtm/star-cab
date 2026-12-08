import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SelfDriveSection } from "@/components/sections/SelfDriveSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Self-Drive Cars in Alwal & Hyderabad | Star Cab's Self-Drive Rentals",
  description:
    "Enquire for self-drive car rentals in Alwal, Secunderabad, and Hyderabad with Star Cab's. Confirm vehicle eligibility, documentation, deposits, and rental terms directly.",
  path: "/self-drive",
});

export default function SelfDrivePage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Self-Drive", path: "/self-drive" },
        ])}
      />
      <PageHero
        eyebrow="Self-Drive Rentals"
        title="Your Journey."
        accentWord="Your Rules."
        description="Travel independently for weekend getaways, personal errands, or outstation road trips. Contact Star Cab's directly to verify eligible self-drive vehicles and rental conditions."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Self-Drive" },
        ]}
      />
      <SelfDriveSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
