"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Info, MessageCircle, Phone } from "lucide-react";
import {
  FLEET_CATEGORIES,
  VEHICLES,
  type FleetCategoryId,
} from "@/data/fleet";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VehicleCard } from "@/components/sections/VehicleCard";
import { trackEvent } from "@/lib/analytics";

interface FleetCatalogueSectionProps {
  initialCategory?: FleetCategoryId;
  showCategoryLinks?: boolean;
  compactHome?: boolean;
}

const COMPACT_HOME_HIDDEN_IDS = new Set([
  "toyota-innova-crysta-6",
  "tempo-traveller-16",
  "sml-ultra-luxury-27",
  "luxury-bus-40",
]);

export function FleetCatalogueSection({
  initialCategory = "all",
  showCategoryLinks = true,
  compactHome = false,
}: FleetCatalogueSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<FleetCategoryId>(initialCategory);

  const filteredVehicles = useMemo(() => {
    if (selectedCategory === "all") {
      return compactHome
        ? VEHICLES.filter((v) => !COMPACT_HOME_HIDDEN_IDS.has(v.id))
        : VEHICLES;
    }
    if (selectedCategory === "self-drive") return [];
    return VEHICLES.filter((v) => v.categoryId === selectedCategory);
  }, [selectedCategory, compactHome]);

  const activeCategoryMeta = FLEET_CATEGORIES.find(
    (c) => c.id === selectedCategory
  );

  return (
    <section id="fleet" className="py-20 lg:py-28 bg-[#141619] text-[#F8FAFC] border-b border-[#353941]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Our Fleet"
            title="Curated Vehicles for"
            accentWord="Every Mile."
            description={activeCategoryMeta?.description}
          />
          {showCategoryLinks && (
            <Link
              href="/fleet"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#F8FAFC] hover:text-[#D4AF37] transition-colors shrink-0"
            >
              <span>View Full Fleet Directory</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* Interactive Category Filters with Animated Royal Blue Underline */}
        <div
          className="mt-8 sm:mt-10 flex items-center gap-6 overflow-x-auto no-scrollbar border-b border-[#353941] -mx-4 px-4 sm:mx-0 sm:px-0"
          role="tablist"
          aria-label="Filter vehicles by category"
        >
          {FLEET_CATEGORIES.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category.id)}
                className={`relative shrink-0 whitespace-nowrap pb-3.5 text-xs sm:text-sm tracking-wide transition-colors duration-200 cursor-pointer ${
                  active
                    ? "text-[#F8FAFC] font-semibold"
                    : "text-[#C1C5CC] font-medium hover:text-[#D4AF37]"
                }`}
              >
                {category.label}
                {active && (
                  <motion.span
                    layoutId="fleet-tab-underline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D4AF37]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Vehicle Grid or Self-Drive Guidance Panel */}
        <AnimatePresence mode="wait">
          {selectedCategory === "self-drive" ? (
            <motion.div
              key="self-drive-panel"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="mt-10 rounded-2xl border border-[#353941] bg-[#202328] p-8 sm:p-12 text-[#F8FAFC] shadow-[0_18px_40px_rgba(16,36,58,0.08)]"
            >
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#353941] bg-[#141619] px-3.5 py-1 text-xs font-semibold text-[#D4AF37] mb-5">
                  <Info className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Direct Verification Required</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#F8FAFC]">
                  Self-Drive Cars — Travel at Your Own Pace
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#C1C5CC]">
                  Star Cab&apos;s offers self-drive car rental services for
                  personal trips, weekend getaways, and everyday travel. Because
                  not every vehicle in our fleet is allocated for self-drive,
                  please confirm eligible vehicles, required identification
                  documentation, deposit requirements, and rental conditions
                  directly with our team.
                </p>

                <div className="mt-7 flex flex-wrap gap-4">
                  <Link
                    href="/self-drive"
                    className="btn-gold-shine inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors"
                  >
                    <span>Explore Self-Drive Guide</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      "Hello Star Cab's, I would like to enquire about self-drive car eligibility, documentation, and availability."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("whatsapp_click", {
                        button_location: "fleet_self_drive_panel",
                        contact_method: "whatsapp",
                        lead_type: "whatsapp_enquiry_initiated",
                        vehicle_category: "Self-Drive Cars",
                      })
                    }
                    className="inline-flex items-center gap-2 rounded-full border border-[#F8FAFC] bg-transparent px-6 py-3 text-sm font-semibold text-[#F8FAFC] hover:bg-[#F8FAFC] hover:text-black transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                  <a
                    href={BUSINESS.phoneHref}
                    onClick={() =>
                      trackEvent("phone_click", {
                        button_location: "fleet_self_drive_panel",
                        contact_method: "phone",
                        lead_type: "phone_call_initiated",
                        vehicle_category: "Self-Drive Cars",
                      })
                    }
                    className="inline-flex items-center gap-2 rounded-full border border-[#F8FAFC] bg-transparent px-6 py-3 text-sm font-semibold text-[#F8FAFC] hover:bg-[#F8FAFC] hover:text-black transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                    <span>{BUSINESS.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 sm:gap-7"
            >
              {filteredVehicles.map((vehicle, index) => (
                <VehicleCard
                  key={vehicle.id}
                  vehicle={vehicle}
                  index={index}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mt-8 text-xs text-[#C1C5CC]">
          * Vehicle photographs shown are representative imagery. Contact{" "}
          {BUSINESS.name} at {BUSINESS.phoneDisplay} for actual vehicle photos,
          pricing, and availability.
        </p>
      </div>
    </section>
  );
}
