import type { Metadata } from "next";
import { FleetCategoryPageView } from "@/components/sections/FleetCategoryPageView";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Tempo Traveller Fleet | 10 to 26 Seater Luxury Coaches",
  description:
    "Compare Star Cabs' Tempo Traveller fleet in Hyderabad—view seating layouts, AC/luggage specs & photos for 10, 12, 17 & 20 seater vans before you book.",
  path: "/fleet/tempo-travellers",
  absoluteTitle: true,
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
      footnote="* Vehicle photographs are representative. Contact Star Cab's at +91 98665 96584 for pricing, luggage space details, and availability."
    />
  );
}
