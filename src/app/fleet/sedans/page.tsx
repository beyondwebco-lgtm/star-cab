import type { Metadata } from "next";
import { FleetCategoryPageView } from "@/components/sections/FleetCategoryPageView";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Sedan Car Rentals in Alwal & Hyderabad | Swift Dzire & Toyota Etios",
  description:
    "Rent Maruti Suzuki Swift Dzire and Toyota Etios sedans in Alwal and Hyderabad for local travel, airport transfers, and outstation trips with Star Cab's.",
  path: "/fleet/sedans",
});

export default function SedansPage() {
  return (
    <FleetCategoryPageView
      categoryId="sedans"
      eyebrow="Sedan Collection"
      title="Sedan"
      accentWord="Cars"
      description="Comfortable, well-maintained sedans tailored for city travel in Alwal and Hyderabad, punctual airport transfers, and smooth outstation drives."
      breadcrumbLabel="Sedan Cars"
      path="/fleet/sedans"
      footnote="* Vehicle photographs are representative. Contact Star Cab's at +91 70139 62181 for pricing, availability, and chauffeur or self-drive eligibility."
    />
  );
}
