import type { Metadata } from "next";
import { FleetCategoryPageView } from "@/components/sections/FleetCategoryPageView";
import { GroupTravelSection } from "@/components/sections/GroupTravelSection";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Luxury Bus Rentals in Hyderabad | 21+1, 27+1, 40 & 50-Seater Buses",
  description:
    "Rent SML Ultra Luxury Buses (21+1 & 27+1) and 40-seater or 50-seater luxury coaches in Hyderabad for weddings, educational tours, corporate outings, and pilgrimages.",
  path: "/fleet/buses",
});

export default function BusesPage() {
  return (
    <>
      <FleetCategoryPageView
        categoryId="buses"
        eyebrow="Coaches & Large Group Travel"
        title="Luxury"
        accentWord="Buses"
        description="From 21+1 and 27+1 SML Ultra Luxury Buses to full-size 40-seater and 50-seater luxury coaches built for weddings, corporate travel, and group tours across Telangana."
        breadcrumbLabel="Luxury Buses"
        path="/fleet/buses"
        footnote="* Vehicle photographs are representative. Contact Star Cab's at +91 98665 96584 for coach configuration, pricing, and date availability."
      />
      <GroupTravelSection />
    </>
  );
}
