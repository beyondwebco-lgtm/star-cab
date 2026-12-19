import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SelfDriveSection } from "@/components/sections/SelfDriveSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Self Drive Cars in Alwal & Hyderabad | Flexible Daily Rates",
  description:
    "Rent well-maintained hatchbacks, sedans & SUVs in Alwal, Bolarum, Kompally & Secunderabad. Easy pickup, flexible plans & transparent pricing. Check availability.",
  path: "/self-drive",
  absoluteTitle: true,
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
