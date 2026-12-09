import type { Metadata } from "next";
import { FleetCategoryPageView } from "@/components/sections/FleetCategoryPageView";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Tempo Traveller Rentals in Secunderabad & Hyderabad | 12+1 & 16+1 Seaters",
  description:
    "Book 12+1 and 16+1 seater Tempo Travellers in Alwal, Secunderabad, and Hyderabad for family tours, pilgrimages, corporate trips, and group travel.",
  path: "/fleet/tempo-travellers",
});

export default function TempoTravellersPage() {
  return (
    <FleetCategoryPageView
      categoryId="tempo"
      eyebrow="Group Mobility"
      title="Tempo"
      accentWord="Travellers"
      description="Comfortable 12+1 and 16+1 seater Tempo Travellers designed for seamless family outings, pilgrimage tours, corporate teams, and weekend escapes from Hyderabad."
      breadcrumbLabel="Tempo Travellers"
      path="/fleet/tempo-travellers"
      footnote="* Vehicle photographs are representative. Contact Star Cab's at +91 70139 62181 for pricing, luggage space details, and availability."
    />
  );
}
