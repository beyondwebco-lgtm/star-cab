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
    <section className="relative py-24 lg:py-32 bg-[#0B0D10] text-white overflow-hidden">
      {/* Full-bleed Background Image */}
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="/images/wedding-luxury.webp"
          alt="Luxury wedding car exterior outside a grand venue at twilight"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D10] via-[#0B0D10]/85 to-[#0B0D10]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-transparent to-[#0B0D10]/70" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <SectionHeading
            eyebrow="Weddings & Milestone Events"
            title="Make Your Special Day"
            accentWord="Extraordinary."
            description="Arrive in refined style. From prestigious luxury saloons for bridal and VIP entries to commanding SUVs and guest coaches, Star Cab's elevates every celebration in Hyderabad and Telangana."
            theme="dark"
          />

          <Reveal delay={0.15} className="mt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A86A] mb-4">
              Signature Wedding &amp; Event Marques
            </p>
            <div className="flex flex-wrap gap-3">
              {WEDDING_MARQUES.map((marque) => (
                <span
                  key={marque}
                  className="inline-flex items-center gap-2 rounded-full border border-[#C9A86A]/40 bg-[#0B0D10]/75 px-4 py-2 text-sm font-medium text-white backdrop-blur-md"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#C9A86A]" aria-hidden="true" />
                  {marque}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.25} className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <Link
                href="/contact?category=Luxury+Cars&travelType=Wedding+or+Event#booking"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#C9A86A] px-7 py-3.5 text-sm font-semibold text-[#0B0D10] transition-colors hover:bg-[#DEC28B]"
              >
                <span>Book a Luxury Car</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </MagneticButton>

            <Link
              href="/fleet/luxury-cars"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md hover:border-[#C9A86A] hover:text-[#C9A86A] transition-colors"
            >
              <span>Explore Luxury Fleet</span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
