"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/RevealText";
import { MagneticButton } from "@/components/ui/MagneticButton";

const WEDDING_MARQUES = [
  "BMW",
  "Audi",
  "Mercedes-Benz",
  "Jaguar",
  "Bentley",
  "Toyota Fortuner",
];

export function WeddingEventSection() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-[#F5EFE6] via-[#EFE5D5] to-[#E5D6BE] text-[#252525] border-t border-[#D9C5AC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Weddings & Milestone Events"
              title="Make Your Special Day"
              accentWord="Extraordinary."
              description="Arrive in refined style. From prestigious luxury saloons for bridal and VIP entries to commanding SUVs and guest coaches, Star Cab's elevates every celebration in Hyderabad and Telangana."
            />

            <Reveal delay={0.15} className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059] mb-4">
                Signature Wedding &amp; Event Marques
              </p>
              <div className="flex flex-wrap gap-2.5">
                {WEDDING_MARQUES.map((marque) => (
                  <span
                    key={marque}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E6DEC8] bg-white px-4 py-2 text-sm font-medium text-[#252525] shadow-xs"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#C5A059]" aria-hidden="true" />
                    {marque}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.25} className="mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton>
                <Link
                  href="/#quick-booking?category=Luxury+Cars&travelType=Round+Trip"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#C5A059] px-7 py-3.5 text-sm font-semibold text-[#252525] transition-colors hover:bg-[#9C7836] hover:text-white"
                >
                  <span>Book a Luxury Car</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </MagneticButton>

              <Link
                href="/fleet/luxury-cars"
                className="inline-flex items-center gap-2 rounded-full border border-[#E6DEC8] bg-white px-6 py-3.5 text-sm font-medium text-[#252525] hover:border-[#C5A059] transition-colors"
              >
                <span>Explore Luxury Fleet</span>
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#E6DEC8] bg-white shadow-[0_20px_50px_rgba(32,33,36,0.08)]">
                <Image
                  src="/images/wedding-luxury.webp"
                  alt="Luxury wedding car exterior outside a grand venue"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover object-center"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
