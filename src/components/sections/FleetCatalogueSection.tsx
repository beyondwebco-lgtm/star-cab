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

interface FleetCatalogueSectionProps {
  initialCategory?: FleetCategoryId;
  showCategoryLinks?: boolean;
}

export function FleetCatalogueSection({
  initialCategory = "all",
  showCategoryLinks = true,
}: FleetCatalogueSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<FleetCategoryId>(initialCategory);

  const filteredVehicles = useMemo(() => {
    if (selectedCategory === "all") return VEHICLES;
    if (selectedCategory === "self-drive") return [];
    return VEHICLES.filter((v) => v.categoryId === selectedCategory);
  }, [selectedCategory]);

  const activeCategoryMeta = FLEET_CATEGORIES.find(
    (c) => c.id === selectedCategory
  );

  return (
    <section id="fleet" className="py-20 lg:py-28 bg-[#FAFAFA] text-[#0B0D10]">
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
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B0D10] hover:text-[#A68649] transition-colors shrink-0"
            >
              <span>View Full Fleet Directory</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* Interactive Category Filters (Swipeable on mobile, wrapped on tablet/desktop) */}
        <div
          className="mt-8 sm:mt-10 flex items-center gap-2.5 overflow-x-auto no-scrollbar -mx-4 px-4 pb-2 sm:mx-0 sm:px-0 sm:pb-0 sm:flex-wrap"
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
                className={`relative shrink-0 whitespace-nowrap rounded-full px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-medium transition-all duration-200 ${
                  active
                    ? "bg-[#0B0D10] text-white shadow-md"
                    : "border border-[#E5E7EB] bg-white text-[#434852] hover:border-[#0B0D10] hover:text-[#0B0D10]"
                }`}
              >
                {category.label}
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
              className="mt-10 rounded-2xl border border-[#C9A86A]/40 bg-[#0B0D10] p-8 sm:p-12 text-white"
            >
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A86A]/40 bg-[#C9A86A]/10 px-3.5 py-1 text-xs font-medium text-[#C9A86A] mb-5">
                  <Info className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Direct Verification Required</span>
                </div>
                <h3 className="font-heading text-2xl sm:text-3xl font-semibold">
                  Self-Drive Cars — Travel at Your Own Pace
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#A3A8B2]">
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
                    className="inline-flex items-center gap-2 rounded-full bg-[#C9A86A] px-6 py-3 text-sm font-semibold text-[#0B0D10] hover:bg-[#DEC28B] transition-colors"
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
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:border-[#C9A86A] hover:text-[#C9A86A] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:border-[#C9A86A] hover:text-[#C9A86A] transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#C9A86A]" aria-hidden="true" />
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
              className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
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

        <p className="mt-8 text-xs text-[#737780]">
          * Vehicle photographs shown are representative imagery. Contact{" "}
          {BUSINESS.name} at {BUSINESS.phoneDisplay} for actual vehicle photos,
          pricing, and availability.
        </p>
      </div>
    </section>
  );
}
