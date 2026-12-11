"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface PillarSlide {
  src: string;
  alt: string;
  label: string;
  capacity: string;
}

interface FeaturedServicePillar {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  slides?: PillarSlide[];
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
    slides: [
      {
        src: "/images/fleet-luxury-bus.webp",
        alt: "40 and 50-seater luxury touring bus for group travel in Hyderabad",
        label: "Luxury Touring Bus",
        capacity: "40 & 50 Seater",
      },
      {
        src: "/images/fleet-sml-bus.webp",
        alt: "SML Ultra Luxury Bus 21+1 and 27+1 seater for corporate and wedding travel",
        label: "SML Ultra Luxury Bus",
        capacity: "21+1 & 27+1 Seater",
      },
      {
        src: "/images/fleet-tempo.webp",
        alt: "Tempo Traveller 12+1 and 16+1 seater for family tours and outings",
        label: "Tempo Traveller",
        capacity: "12+1 & 16+1 Seater",
      },
    ],
    href: "/bus-rental-hyderabad",
    enquiryHref: "/#quick-booking?category=Luxury+Buses&travelType=Outstation",
    ctaLabel: "Explore Group Coaches",
  },
];

function BusGallerySlider({ slides }: { slides: PillarSlide[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const current = slides[activeIndex];

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % slides.length);

  return (
    <div
      className="overflow-hidden rounded-2xl border border-[#353941] bg-[#08090B] shadow-[0_18px_40px_rgba(16,36,58,0.08)]"
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = e.changedTouches[0].clientX - touchStartX.current;
        if (delta > 40) goPrev();
        if (delta < -40) goNext();
        touchStartX.current = null;
      }}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#202328]">
        <Image
          key={current.src}
          src={current.src}
          alt={current.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 48vw"
          className="object-contain p-3 sm:p-4 transition-all duration-300"
        />

        {/* Slide Counter */}
        <div className="absolute top-3 right-3 z-10 rounded-full border border-[#D4AF37]/60 bg-[#F8FAFC] px-3 py-1 text-xs font-bold text-[#08090B]">
          <span className="text-[#D4AF37]">{activeIndex + 1}</span>
          <span className="mx-1 text-[#C1C5CC]">/</span>
          <span>{slides.length}</span>
        </div>

        {/* Left & Right Scroll Buttons */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous bus option"
          className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#353941] bg-[#08090B]/95 text-[#F8FAFC] shadow-md transition-all hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#08090B] cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next bus option"
          className="absolute right-3 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#353941] bg-[#08090B]/95 text-[#F8FAFC] shadow-md transition-all hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#08090B] cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Neat Bus Option Selector Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 border-t border-[#353941] bg-[#08090B] px-4 py-3">
        <div>
          <p className="font-serif text-sm sm:text-base font-bold text-[#F8FAFC]">
            {current.label}
          </p>
          <p className="text-xs font-semibold text-[#D4AF37]">
            {current.capacity}
          </p>
        </div>

        <div className="flex items-center gap-2" role="tablist" aria-label="Select bus photo">
          {slides.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={slide.label}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Show ${slide.label}`}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-full px-3 py-1 text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#F8FAFC] text-[#08090B]"
                    : "bg-[#202328] text-[#C1C5CC] hover:bg-[#353941] hover:text-[#F8FAFC]"
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function ServicesSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-20 lg:py-28 bg-[#08090B] text-[#C1C5CC] border-b border-[#353941] overflow-x-hidden">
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
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#F8FAFC] hover:text-[#D4AF37] transition-colors shrink-0"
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
                  {pillar.slides ? (
                    <BusGallerySlider slides={pillar.slides} />
                  ) : (
                    <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#353941] bg-[#202328] shadow-[0_18px_40px_rgba(16,36,58,0.08)]">
                      <Image
                        src={pillar.image}
                        alt={pillar.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  )}
                </motion.div>

                <div className={isReversed ? "lg:col-span-6 lg:order-1" : "lg:col-span-6"}>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="h-[2px] w-6 bg-[#D4AF37]" aria-hidden="true" />
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                      {pillar.eyebrow}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F8FAFC] leading-tight">
                    {pillar.title}
                  </h3>

                  <p className="mt-4 text-base sm:text-lg font-medium leading-relaxed text-[#C1C5CC]">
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
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#F8FAFC] hover:text-[#D4AF37] transition-colors"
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
        <div className="mt-20 pt-14 border-t border-[#353941]">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37] mb-6">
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
                  className="group flex items-center justify-between border-b border-[#353941] py-3.5 text-sm transition-colors hover:border-[#D4AF37]"
                >
                  <span className="text-base font-bold text-[#F8FAFC] group-hover:text-[#D4AF37] transition-colors">
                    {service.title}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#D4AF37] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
          <p className="mt-6 text-xs text-[#C1C5CC]">
            * Specific service scope, vehicle suitability, and scheduling terms
            are confirmed directly with Star Cab&apos;s prior to dispatch.
          </p>
        </div>
      </div>
    </section>
  );
}
