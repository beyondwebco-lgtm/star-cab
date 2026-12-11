import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Phone, MessageCircle } from "lucide-react";
import { VEHICLES, type FleetCategoryId } from "@/data/fleet";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { PageHero } from "@/components/ui/PageHero";
import { VehicleCard } from "@/components/sections/VehicleCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { getBreadcrumbJsonLd } from "@/lib/seo";
import { TrackedAnchor } from "@/components/analytics/TrackedLink";

interface FleetCategoryPageViewProps {
  categoryId: Exclude<FleetCategoryId, "all" | "self-drive">;
  eyebrow: string;
  title: string;
  accentWord: string;
  description: string;
  breadcrumbLabel: string;
  path: string;
  footnote?: string;
}

const OTHER_CATEGORIES = [
  { id: "sedans", label: "Sedan Cars", href: "/fleet/sedans" },
  { id: "suvs", label: "SUVs & MPVs", href: "/fleet/suvs" },
  { id: "luxury", label: "Luxury Cars", href: "/fleet/luxury-cars" },
  { id: "tempo", label: "Tempo Travellers", href: "/fleet/tempo-travellers" },
  { id: "buses", label: "Luxury Buses", href: "/fleet/buses" },
];

export function FleetCategoryPageView({
  categoryId,
  eyebrow,
  title,
  accentWord,
  description,
  breadcrumbLabel,
  path,
  footnote,
}: FleetCategoryPageViewProps) {
  const vehicles = VEHICLES.filter((v) => v.categoryId === categoryId);

  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Our Fleet", path: "/fleet" },
          { name: breadcrumbLabel, path },
        ])}
      />

      <PageHero
        eyebrow={eyebrow}
        title={title}
        accentWord={accentWord}
        description={description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Our Fleet", href: "/fleet" },
          { label: breadcrumbLabel },
        ]}
      />

      <section className="py-16 lg:py-24 bg-[#08090B] text-[#C1C5CC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Quick Navigation */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/fleet"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#F8FAFC] hover:text-[#D4AF37] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All Vehicles</span>
            </Link>

            <div className="flex flex-wrap gap-2">
              {OTHER_CATEGORIES.filter((c) => c.id !== categoryId).map((c) => (
                <Link
                  key={c.id}
                  href={c.href}
                  className="rounded-full border border-[#353941] bg-[#141619] px-4 py-1.5 text-xs font-medium text-[#F8FAFC] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                >
                  {c.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((vehicle, index) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                index={index}
              />
            ))}
          </div>

          {footnote && (
            <p className="mt-8 text-xs leading-relaxed text-[#C1C5CC]">
              {footnote}
            </p>
          )}

          {/* Bottom Direct Enquiry CTA */}
          <div className="mt-14 rounded-2xl border border-[#353941] bg-[#F8FAFC] p-8 sm:p-10 text-[#08090B] flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between shadow-[0_18px_40px_rgba(16,36,58,0.16)]">
            <div>
              <h2 className="font-serif text-2xl font-medium text-[#08090B]">
                Need Pricing or Custom Itinerary Support?
              </h2>
              <p className="mt-2 text-sm text-[#C1C5CC]">
                Speak directly with {BUSINESS.name} for current vehicle
                availability and booking terms.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <TrackedAnchor
                href={BUSINESS.phoneHref}
                eventName="phone_click"
                eventParams={{
                  button_location: `fleet_category_${categoryId}`,
                  contact_method: "phone",
                  lead_type: "phone_call_initiated",
                  vehicle_category: breadcrumbLabel,
                }}
                className="btn-gold-shine inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-semibold"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{BUSINESS.phoneDisplay}</span>
              </TrackedAnchor>
              <TrackedAnchor
                href={buildWhatsAppUrl(
                  `Hello Star Cab's, I would like to enquire about ${breadcrumbLabel} availability and pricing.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                eventName="whatsapp_click"
                eventParams={{
                  button_location: `fleet_category_${categoryId}`,
                  contact_method: "whatsapp",
                  lead_type: "whatsapp_enquiry_initiated",
                  vehicle_category: breadcrumbLabel,
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#202328] px-6 py-3 text-xs sm:text-sm font-semibold text-[#F8FAFC] hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#08090B] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span>WhatsApp</span>
              </TrackedAnchor>
              <Link
                href="/#quick-booking"
                className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#202328] px-6 py-3 text-xs sm:text-sm font-semibold text-[#F8FAFC] hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#08090B] transition-colors"
              >
                <span>Booking Form</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
