"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Crown } from "lucide-react";
import { VEHICLES } from "@/data/fleet";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VehicleCard } from "@/components/sections/VehicleCard";
import { Reveal } from "@/components/ui/RevealText";

export function LuxuryShowcaseSection() {
  const luxuryVehicles = VEHICLES.filter((v) => v.categoryId === "luxury");

  return (
    <section className="relative py-20 lg:py-28 bg-[#0D1838] text-[#F8F1E4] border-t border-[#D4A24A]/30 overflow-hidden">
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-80 w-[700px] rounded-full bg-[#1D3A8A]/30 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="The Chauffeur Prestige Collection"
            title="Flagship Luxury."
            accentWord="Uncompromising Presence."
            description="Arrive in timeless distinction. Choose from BMW, Audi, Jaguar XF, Jaguar XJL, Mercedes-Benz, and Bentley — curated for executive travel, weddings, and milestone events."
            theme="dark"
          />

          <Reveal delay={0.15}>
            <Link
              href="/fleet/luxury-cars"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4A24A]/55 bg-[#13224D] px-5 py-2.5 text-sm font-semibold text-[#D4A24A] transition-colors hover:bg-[#D4A24A] hover:text-[#0D1838] shrink-0"
            >
              <Crown className="h-4 w-4" aria-hidden="true" />
              <span>View Luxury Fleet</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 flex overflow-x-auto snap-x snap-mandatory gap-5 -mx-4 px-4 pb-4 no-scrollbar sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-7">
          {luxuryVehicles.map((vehicle, index) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              index={index}
              darkSurface
            />
          ))}
        </div>

        <p className="mt-8 text-xs text-[#F8F1E4]/75">
          Note: Brand-level luxury listings represent marque availability. Specific
          model trim and colour availability are confirmed directly at the time
          of enquiry.
        </p>
      </div>
    </section>
  );
}
