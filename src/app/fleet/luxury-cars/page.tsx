import type { Metadata } from "next";
import { FleetCategoryPageView } from "@/components/sections/FleetCategoryPageView";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Luxury Car Rentals in Hyderabad | BMW, Audi, Jaguar, Mercedes-Benz & Bentley",
  description:
    "Hire BMW, Audi, Jaguar XF, Jaguar XJL, Mercedes-Benz, and Bentley luxury cars in Hyderabad for weddings, VIP delegations, and corporate arrivals with Star Cab's.",
  path: "/fleet/luxury-cars",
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
      darkSurface
      footnote="* Brand-level listings (BMW, Audi, Mercedes-Benz, Bentley) represent marque availability; specific models and colour options are confirmed directly upon enquiry."
    />
  );
}
