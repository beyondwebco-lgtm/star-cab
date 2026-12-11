import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Phone, MessageCircle } from "lucide-react";
import { VEHICLES, type FleetCategoryId } from "@/data/fleet";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { PageHero } from "@/components/ui/PageHero";
import { VehicleCard } from "@/components/sections/VehicleCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { getBreadcrumbJsonLd } from "@/lib/seo";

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

      <section className="py-16 lg:py-24 bg-[#F8F1E4] text-[#14182B]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Quick Navigation */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/fleet"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#4A5168] hover:text-[#85580F] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All Vehicles</span>
            </Link>

            <div className="flex flex-wrap gap-2">
              {OTHER_CATEGORIES.filter((c) => c.id !== categoryId).map((c) => (
                <Link
                  key={c.id}
                  href={c.href}
                  className="rounded-full border border-[#D4A24A]/40 bg-[#FDF9F1] px-4 py-1.5 text-xs font-medium text-[#14182B] hover:border-[#D4A24A] hover:text-[#85580F] transition-colors"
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
            <p className="mt-8 text-xs leading-relaxed text-[#4A5168]">
              {footnote}
            </p>
          )}

          {/* Bottom Direct Enquiry CTA */}
          <div className="mt-14 rounded-2xl border border-[#D4A24A]/45 bg-[#0D1838] p-8 sm:p-10 text-[#F8F1E4] flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between shadow-[0_18px_40px_rgba(13,24,56,0.16)]">
            <div>
              <h2 className="font-serif text-2xl font-medium text-[#F8F1E4]">
                Need Pricing or Custom Itinerary Support?
              </h2>
              <p className="mt-2 text-sm text-[#F8F1E4]/80">
                Speak directly with {BUSINESS.name} for current vehicle
                availability and booking terms.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="btn-gold-shine inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-semibold"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl(
                  `Hello Star Cab's, I would like to enquire about ${breadcrumbLabel} availability and pricing.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#D4A24A]/45 bg-[#13224D] px-6 py-3 text-xs sm:text-sm font-semibold text-[#F8F1E4] hover:border-[#D4A24A] hover:bg-[#D4A24A] hover:text-[#0D1838] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <Link
                href="/#quick-booking"
                className="inline-flex items-center gap-2 rounded-full border border-[#D4A24A]/45 bg-[#13224D] px-6 py-3 text-xs sm:text-sm font-semibold text-[#F8F1E4] hover:border-[#D4A24A] hover:bg-[#D4A24A] hover:text-[#0D1838] transition-colors"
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
