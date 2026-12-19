import type { Metadata } from "next";
import { FleetCategoryPageView } from "@/components/sections/FleetCategoryPageView";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Luxury Car Rental Hyderabad | Madhapur, Jubilee Hills & More",
  description:
    "Book premium sedans & luxury SUVs for VIP transfers, corporate events & weddings in Madhapur, Hitech City, Gachibowli & Jubilee Hills. Reserve with Star Cabs.",
  path: "/fleet/luxury-cars",
  absoluteTitle: true,
});

export default function LuxuryCarsPage() {
  return (
    <FleetCategoryPageView
      categoryId="luxury"
      eyebrow="The Prestige Collection"
      title="Premium Luxury"
      accentWord="Cars"
      description="Sophisticated luxury automobiles curated for weddings, executive VIP movements, and grand occasions across Hyderabad and Telangana."
      breadcrumbLabel="Luxury Cars"
      path="/fleet/luxury-cars"
      footnote="* Brand-level listings (BMW, Audi, Mercedes-Benz, Bentley) represent marque availability; specific models and colour options are confirmed directly upon enquiry."
    />
  );
}
