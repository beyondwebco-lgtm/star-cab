"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Users, BusFront } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/RevealText";
import { MagneticButton } from "@/components/ui/MagneticButton";

const CAPACITY_TIERS = [
  {
    vehicle: "Tempo Traveller",
    capacity: "12+1",
    seatsPercent: 26,
    idealFor: "Close family tours & weekend trips",
    href: "/fleet/tempo-travellers",
  },
  {
    vehicle: "Tempo Traveller",
    capacity: "16+1",
    seatsPercent: 34,
    idealFor: "Extended family trips & team outings",
    href: "/fleet/tempo-travellers",
  },
  {
    vehicle: "SML Ultra Luxury Bus",
    capacity: "21+1",
    seatsPercent: 44,
    idealFor: "Corporate delegations & wedding shuttles",
    href: "/fleet/buses",
  },
  {
    vehicle: "SML Ultra Luxury Bus",
    capacity: "27+1",
    seatsPercent: 56,
    idealFor: "Mid-sized group tours & events",
    href: "/fleet/buses",
  },
  {
    vehicle: "Luxury Bus",
    capacity: "40 Seater",
    seatsPercent: 80,
    idealFor: "Educational tours & pilgrimage trips",
    href: "/fleet/buses",
  },
  {
    vehicle: "Luxury Bus",
    capacity: "50 Seater",
    seatsPercent: 100,
    idealFor: "Large wedding convoys & group travel",
    href: "/fleet/buses",
  },
];

const TRAVEL_CATEGORIES = [
  "Family tours",
  "Corporate trips",
  "Wedding transportation",
  "Educational tours",
  "Pilgrimage trips",
  "Group outings",
];

export function GroupTravelSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-20 lg:py-28 bg-[#FFFFFF] text-[#252525] border-t border-[#E6DEC8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left: Heading, Imagery & Categories */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Group Mobility & Coaches"
              title="Big Groups."
              accentWord="Bigger Comfort."
              description="From agile 12+1 Tempo Travellers to spacious 50-seater luxury touring buses, travel together across Hyderabad, Telangana, and outstation routes without compromise."
            />

            <Reveal delay={0.15} className="mt-8">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#E6DEC8]">
                  <Image
                    src="/images/fleet-tempo.webp"
                    alt="Representative Tempo Traveller for 12+1 and 16+1 group trips"
                    fill
                    sizes="(max-width: 1024px) 50vw, 22vw"
                    className="object-cover object-[center_58%]"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#E6DEC8]">
                  <Image
                    src="/images/fleet-luxury-bus.webp"
                    alt="Representative 40 and 50 seater luxury touring coach"
                    fill
                    sizes="(max-width: 1024px) 50vw, 22vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2} className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#737780] mb-3">
                Ideal For
              </p>
              <div className="flex flex-wrap gap-2">
                {TRAVEL_CATEGORIES.map((category) => (
                  <span
                    key={category}
                    className="rounded-full border border-[#E6DEC8] bg-white px-3.5 py-1.5 text-xs font-medium text-[#252525]"
                  >
                    {category}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.25} className="mt-8">
              <MagneticButton>
                <Link
                  href="/contact?category=Luxury+Buses&travelType=Group+Travel#booking"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#C5A059] px-7 py-3.5 text-sm font-semibold text-[#252525] transition-colors hover:bg-[#9C7836] hover:text-white"
                >
                  <BusFront className="h-4 w-4 text-[#252525]" aria-hidden="true" />
                  <span>Enquire for Group Travel</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </MagneticButton>
            </Reveal>
          </div>

          {/* Right: Animated Capacity Comparison */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E6DEC8] bg-white p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between pb-5 mb-6 border-b border-[#E6DEC8]">
                <div>
                  <h3 className="font-heading text-lg font-semibold text-[#252525]">
                    Fleet Capacity Comparison
                  </h3>
                  <p className="text-xs text-[#737780] mt-0.5">
                    12+1 Tempo Travellers up to 50-Seater Luxury Buses
                  </p>
                </div>
                <Users className="h-5 w-5 text-[#C5A059]" aria-hidden="true" />
              </div>

              <div className="space-y-5">
                {CAPACITY_TIERS.map((tier, idx) => (
                  <Link
                    key={`${tier.vehicle}-${tier.capacity}`}
                    href={tier.href}
                    className="group block rounded-xl p-3 -mx-3 transition-colors hover:bg-[#FAF8F3]"
                  >
                    <div className="flex items-center justify-between gap-4 mb-2">
                      <div>
                        <span className="font-heading text-sm sm:text-base font-semibold text-[#252525] group-hover:text-[#9C7836] transition-colors">
                          {tier.vehicle}
                        </span>
                        <span className="block text-xs text-[#737780]">
                          {tier.idealFor}
                        </span>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#FAF8F3] border border-[#E6DEC8] px-3 py-1 text-xs font-semibold text-[#C5A059]">
                        {tier.capacity}
                      </span>
                    </div>

                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F1F2F4]">
                      <motion.div
                        initial={
                          prefersReducedMotion
                            ? { width: `${tier.seatsPercent}%` }
                            : { width: 0 }
                        }
                        whileInView={{ width: `${tier.seatsPercent}%` }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: 0.75,
                          delay: idx * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="h-full rounded-full bg-gradient-to-r from-[#D5C39A] to-[#C5A059]"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
