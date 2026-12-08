import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { GallerySection } from "@/components/sections/GallerySection";
import { ContactSection } from "@/components/sections/ContactSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Vehicle Gallery | Luxury Cars, SUVs, Sedans & Coaches — Star Cab's",
  description:
    "View representative imagery of Star Cab's luxury car exteriors, bespoke rear cabins, SUVs, sedans, Tempo Travellers, and touring coaches in Hyderabad.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ])}
      />
      <PageHero
        eyebrow="Automotive Showcase"
        title="Crafted for"
        accentWord="Every Arrival."
        description="Browse representative photography across our luxury marques, executive interiors, SUVs, sedans, and group coaches."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Gallery" },
        ]}
      />
      <GallerySection />
      <ContactSection />
    </>
  );
}
