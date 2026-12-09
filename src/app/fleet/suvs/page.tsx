import type { Metadata } from "next";
import { FleetCategoryPageView } from "@/components/sections/FleetCategoryPageView";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "SUV & MPV Rentals in Hyderabad | Fortuner, Innova & Innova Crysta",
  description:
    "Book Toyota Fortuner, Toyota Innova (7+1), and Toyota Innova Crysta (6+1 & 7+1) in Alwal and Hyderabad for family trips, corporate travel, and outstation tours.",
  path: "/fleet/suvs",
});

export default function SuvsPage() {
  return (
    <FleetCategoryPageView
      categoryId="suvs"
      eyebrow="SUVs & MPVs"
      title="Commanding Comfort"
      accentWord="For Every Road."
      description="From executive Toyota Fortuner SUVs to spacious 6+1 and 7+1 Toyota Innova Crysta MPVs built for family tours, airport luggage, and corporate travel."
      breadcrumbLabel="SUVs & MPVs"
      path="/fleet/suvs"
      footnote="* Vehicle photographs are representative. Contact Star Cab's at +91 70139 62181 for exact seating confirmation, pricing, and availability."
    />
  );
}
