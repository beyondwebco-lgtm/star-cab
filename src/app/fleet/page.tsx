import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { FleetCatalogueSection } from "@/components/sections/FleetCatalogueSection";
import { LuxuryShowcaseSection } from "@/components/sections/LuxuryShowcaseSection";
import { GroupTravelSection } from "@/components/sections/GroupTravelSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Our Fleet | Sedans, SUVs, Luxury Cars, Tempo Travellers & Buses",
  description:
    "Browse the complete Star Cab's fleet in Hyderabad: Swift Dzire, Etios, Fortuner, Innova Crysta, BMW, Audi, Jaguar XF, Jaguar XJL, Mercedes-Benz, Bentley, Tempo Travellers & 50-seater buses.",
  path: "/fleet",
});

const FLEET_DIR = [
  { label: "Sedan Cars", href: "/fleet/sedans" },
  { label: "SUVs & MPVs", href: "/fleet/suvs" },
  { label: "Luxury Cars", href: "/fleet/luxury-cars" },
  { label: "Tempo Travellers", href: "/fleet/tempo-travellers" },
  { label: "Luxury Buses", href: "/fleet/buses" },
];

export default function FleetPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Our Fleet", path: "/fleet" },
        ])}
      />
      <PageHero
        eyebrow="5-Seater Cars to 50-Seater Buses"
        title="The Complete"
        accentWord="Star Cab's Fleet."
        description="Explore comfortable sedans, executive SUVs, prestigious luxury marques, Tempo Travellers, and ultra-luxury touring coaches across Alwal, Hyderabad, and Telangana."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Our Fleet" },
        ]}
      />

      {/* Dedicated Category Page Links */}
      <div className="bg-[#F8F1E4] border-b border-[#D4A24A]/35">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#85580F] mr-2">
            Category Pages:
          </span>
          {FLEET_DIR.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full border border-[#D4A24A]/40 bg-[#FDF9F1] px-4 py-1.5 text-xs font-medium text-[#14182B] hover:border-[#D4A24A] hover:text-[#85580F] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      <FleetCatalogueSection showCategoryLinks={false} />
      <LuxuryShowcaseSection />
      <GroupTravelSection />
    </>
  );
}
