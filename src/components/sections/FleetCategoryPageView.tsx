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
  darkSurface?: boolean;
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
  darkSurface = false,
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

      <section
        className={`py-16 lg:py-24 ${
          darkSurface
            ? "bg-[#0B0D10] text-white"
            : "bg-[#FAFAFA] text-[#0B0D10]"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Quick Navigation */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/fleet"
              className={`inline-flex items-center gap-2 text-sm font-medium transition-colors ${
                darkSurface
                  ? "text-white/80 hover:text-[#C9A86A]"
                  : "text-[#434852] hover:text-[#0B0D10]"
              }`}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All Vehicles</span>
            </Link>

            <div className="flex flex-wrap gap-2">
              {OTHER_CATEGORIES.filter((c) => c.id !== categoryId).map((c) => (
                <Link
                  key={c.id}
                  href={c.href}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                    darkSurface
                      ? "border border-white/15 bg-[#171A20] text-white/85 hover:border-[#C9A86A] hover:text-[#C9A86A]"
                      : "border border-[#E5E7EB] bg-white text-[#434852] hover:border-[#0B0D10] hover:text-[#0B0D10]"
                  }`}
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
                darkSurface={darkSurface}
              />
            ))}
          </div>

          {footnote && (
            <p
              className={`mt-8 text-xs leading-relaxed ${
                darkSurface ? "text-[#A3A8B2]" : "text-[#737780]"
              }`}
            >
              {footnote}
            </p>
          )}

          {/* Bottom Direct Enquiry CTA */}
          <div
            className={`mt-14 rounded-2xl border p-8 sm:p-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between ${
              darkSurface
                ? "border-white/15 bg-[#171A20]"
                : "border-[#E5E7EB] bg-white"
            }`}
          >
            <div>
              <h2 className="font-heading text-2xl font-semibold">
                Need Pricing or Custom Itinerary Support?
              </h2>
              <p
                className={`mt-2 text-sm ${
                  darkSurface ? "text-[#A3A8B2]" : "text-[#737780]"
                }`}
              >
                Speak directly with {BUSINESS.name} for current vehicle
                availability and booking terms.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#C9A86A] px-6 py-3 text-xs sm:text-sm font-semibold text-[#0B0D10] hover:bg-[#DEC28B]"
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
                className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-xs sm:text-sm font-semibold transition-colors ${
                  darkSurface
                    ? "border-white/20 text-white hover:border-[#C9A86A]"
                    : "border-[#E5E7EB] text-[#0B0D10] hover:border-[#0B0D10]"
                }`}
              >
                <MessageCircle className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <Link
                href="/contact#booking"
                className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-semibold ${
                  darkSurface
                    ? "bg-white text-[#0B0D10]"
                    : "bg-[#0B0D10] text-white"
                }`}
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
