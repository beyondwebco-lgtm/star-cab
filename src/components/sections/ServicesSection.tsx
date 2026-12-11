"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface FeaturedServicePillar {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  enquiryHref: string;
  ctaLabel: string;
}

const SERVICE_PILLARS: FeaturedServicePillar[] = [
  {
    eyebrow: "01 · Airport Transfers",
    title: "Punctual RGIA Pickups & Drops",
    description:
      "Coordinated chauffeur-driven transfers between Rajiv Gandhi International Airport (Shamshabad) and Alwal, Secunderabad, and Greater Hyderabad—tailored to your flight schedule.",
    image: "/images/hero-1.webp",
    imageAlt: "Executive chauffeur sedan for Hyderabad RGIA airport transfers",
    href: "/airport-taxi-hyderabad",
    enquiryHref: "/#quick-booking?category=Sedan+Cars&travelType=Airport+Transfer",
    ctaLabel: "Explore Airport Transfers",
  },
  {
    eyebrow: "02 · Wedding & VIP Luxury",
    title: "Statement Arrivals & Event Convoys",
    description:
      "Elevate bridal entries, VIP movements, and milestone celebrations with BMW, Audi, Mercedes-Benz, Jaguar, and Bentley marques alongside coordinated guest coaches.",
    image: "/images/wedding-luxury.webp",
    imageAlt: "Luxury wedding car parked outside a grand celebration venue",
    href: "/fleet/luxury-cars",
    enquiryHref: "/#quick-booking?category=Luxury+Cars&travelType=Round+Trip",
    ctaLabel: "View Luxury Collection",
  },
  {
    eyebrow: "03 · Corporate & Executive",
    title: "Discreet Business Mobility",
    description:
      "Executive sedans, 6+1 captain-seat Innova Crystas, and team shuttles structured for corporate delegations, client visits, and daily leadership travel.",
    image: "/images/interior-luxury.webp",
    imageAlt: "Bespoke leather rear executive cabin for corporate travel in Hyderabad",
    href: "/car-rental-hyderabad",
    enquiryHref: "/#quick-booking?category=SUVs+%26+MPVs&travelType=Local+Rental",
    ctaLabel: "Corporate Car Rentals",
  },
  {
    eyebrow: "04 · Outstation Journeys",
    title: "Highway Comfort Across Telangana",
    description:
      "Well-maintained sedans, Innova Crysta MPVs, and multi-passenger coaches for weekend family tours, temple pilgrimages, and interstate corridors.",
    image: "/images/fleet-innova-crysta.webp",
    imageAlt: "Toyota Innova Crysta MPV ready for outstation highway travel from Hyderabad",
    href: "/outstation-cabs-hyderabad",
    enquiryHref: "/#quick-booking?category=SUVs+%26+MPVs&travelType=Outstation",
    ctaLabel: "Plan Outstation Trip",
  },
  {
    eyebrow: "05 · Self-Drive Rentals",
    title: "Your Journey, Your Schedule",
    description:
      "Drive independently for personal errands or weekend road trips. Contact Star Cab's directly to confirm eligible self-drive vehicles, ID verification, and rental terms.",
    image: "/images/self-drive.webp",
    imageAlt: "Self-drive rental car ready for departure in Alwal, Hyderabad",
    href: "/self-drive",
    enquiryHref: "/#quick-booking?category=Self-Drive+Cars&travelType=Self+Drive",
    ctaLabel: "Self-Drive Guidelines",
  },
  {
    eyebrow: "06 · Group & Coach Travel",
    title: "12+1 Tempo Travellers to 50-Seater Buses",
    description:
      "Travel together without splitting groups. Choose 12+1 and 16+1 Tempo Travellers, 21+1 and 27+1 SML Ultra Luxury Buses, or 40 and 50-seater touring coaches.",
    image: "/images/fleet-luxury-bus.webp",
    imageAlt: "40 and 50-seater luxury touring bus for group travel in Hyderabad",
    href: "/bus-rental-hyderabad",
    enquiryHref: "/#quick-booking?category=Luxury+Buses&travelType=Outstation",
    ctaLabel: "Explore Group Coaches",
  },
];

export function ServicesSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-20 lg:py-28 bg-[#F8F1E4] text-[#14182B] border-b border-[#D4A24A]/30 overflow-x-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Tailored Travel Solutions"
            title="The Right Ride for"
            accentWord="Every Occasion."
            description="From punctual airport transfers and executive travel to grand wedding convoys and 50-seater group expeditions."
          />
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D1838] hover:text-[#85580F] transition-colors shrink-0"
          >
            <span>Explore All 12 Services</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Alternating Editorial Image-and-Text Service Rows */}
        <div className="mt-14 space-y-16 lg:space-y-24">
          {SERVICE_PILLARS.map((pillar, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <motion.article
                key={pillar.eyebrow}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14 items-center"
              >
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, x: isReversed ? 24 : -24 }
                  }
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className={isReversed ? "lg:col-span-6 lg:order-2" : "lg:col-span-6"}
                >
                  <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#D4A24A]/40 bg-[#F1E4CB] shadow-[0_18px_40px_rgba(13,24,56,0.08)]">
                    <Image
                      src={pillar.image}
                      alt={pillar.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                </motion.div>

                <div className={isReversed ? "lg:col-span-6 lg:order-1" : "lg:col-span-6"}>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="h-[1px] w-6 bg-[#D4A24A]" aria-hidden="true" />
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85580F]">
                      {pillar.eyebrow}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-medium text-[#14182B] leading-tight">
                    {pillar.title}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-[#4A5168]">
                    {pillar.description}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <Link
                      href={pillar.enquiryHref}
                      className="btn-gold-shine inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-semibold"
                    >
                      <span>Enquire Now</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    <Link
                      href={pillar.href}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0D1838] hover:text-[#85580F] transition-colors"
                    >
                      <span>{pillar.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Minimal Editorial Directory of All 12 Services */}
        <div className="mt-20 pt-14 border-t border-[#D4A24A]/35">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#85580F] mb-6">
            Complete Service Directory
          </p>
          <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const enquiryHref = `/#quick-booking?category=${encodeURIComponent(
                service.categoryHint
              )}&service=${encodeURIComponent(service.title)}`;
              return (
                <Link
                  key={service.id}
                  href={enquiryHref}
                  className="group flex items-center justify-between border-b border-[#D4A24A]/30 py-3.5 text-sm transition-colors hover:border-[#D4A24A]"
                >
                  <span className="font-medium text-[#14182B] group-hover:text-[#85580F] transition-colors">
                    {service.title}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#85580F] opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
          <p className="mt-6 text-xs text-[#4A5168]">
            * Specific service scope, vehicle suitability, and scheduling terms
            are confirmed directly with Star Cab&apos;s prior to dispatch.
          </p>
        </div>
      </div>
    </section>
  );
}
