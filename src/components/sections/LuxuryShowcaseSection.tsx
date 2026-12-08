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
    <section className="relative py-20 lg:py-28 bg-[#0B0D10] text-white overflow-hidden">
      {/* Subtle Architectural Backdrop Accents */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-96 w-[760px] rounded-full bg-[#C9A86A]/8 blur-[140px]"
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
              className="inline-flex items-center gap-2 rounded-full border border-[#C9A86A]/50 bg-[#171A20] px-5 py-2.5 text-sm font-medium text-[#C9A86A] transition-colors hover:bg-[#C9A86A] hover:text-[#0B0D10] shrink-0"
            >
              <Crown className="h-4 w-4" aria-hidden="true" />
              <span>View Luxury Fleet</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {luxuryVehicles.map((vehicle, index) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              index={index}
              darkSurface
            />
          ))}
        </div>

        <p className="mt-8 text-xs text-[#737780]">
          Note: Brand-level luxury listings represent marque availability. Specific
          model trim and colour availability are confirmed directly at the time
          of enquiry.
        </p>
      </div>
    </section>
  );
}
