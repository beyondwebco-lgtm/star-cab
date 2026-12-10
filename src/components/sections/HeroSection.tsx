"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  CalendarCheck,
  CarFront,
  ChevronLeft,
  ChevronRight,
  Clock,
  Phone,
  ShieldCheck,
  Users,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { trackEvent } from "@/lib/analytics";

interface HeroSlide {
  id: string;
  name: string;
  category: string;
  seating: string;
  description: string;
  src: string;
  alt: string;
  travelTypeHint?: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "hero-bmw",
    name: "BMW",
    category: "Luxury Cars",
    seating: "Chauffeur Prestige",
    description:
      "Executive German luxury for weddings, VIP arrivals, and corporate delegations across Hyderabad.",
    src: "/images/luxury-bmw.webp",
    alt: "BMW luxury car available for chauffeur-driven travel in Hyderabad",
    travelTypeHint: "Round Trip",
  },
  {
    id: "hero-crysta",
    name: "Toyota Innova Crysta (7+1)",
    category: "SUVs & MPVs",
    seating: "6+1 & 7+1 Seater",
    description:
      "Spacious executive MPV built for comfortable RGIA airport transfers, family tours, and highways.",
    src: "/images/fleet-innova-crysta.webp",
    alt: "Toyota Innova Crysta 7+1 seater MPV in Hyderabad",
    travelTypeHint: "Outstation",
  },
  {
    id: "hero-mercedes",
    name: "Mercedes-Benz",
    category: "Luxury Cars",
    seating: "Chauffeur Standard",
    description:
      "Timeless chauffeur-driven poise tailored for milestone celebrations, weddings, and diplomatic travel.",
    src: "/images/luxury-mercedes.webp",
    alt: "Mercedes-Benz luxury sedan available through Star Cab's Hyderabad",
    travelTypeHint: "Local Rental",
  },
  {
    id: "hero-dzire",
    name: "Maruti Suzuki Swift Dzire",
    category: "Sedan Cars",
    seating: "5 Seater",
    description:
      "Refined, fuel-efficient sedan ideal for everyday city travel, business commutes, and airport pickups.",
    src: "/images/fleet-dzire.webp",
    alt: "Maruti Suzuki Swift Dzire sedan in Alwal, Hyderabad",
    travelTypeHint: "Airport Transfer",
  },
  {
    id: "hero-tempo",
    name: "Tempo Traveller (12+1)",
    category: "Tempo Travellers",
    seating: "12+1 & 16+1 Seater",
    description:
      "Comfortable group traveller suited for family pilgrimages, wedding guest shuttles, and team outings.",
    src: "/images/fleet-tempo.webp",
    alt: "12+1 and 16+1 seater Tempo Traveller in Secunderabad",
    travelTypeHint: "Outstation",
  },
  {
    id: "hero-bus",
    name: "Luxury Bus (50 Seater)",
    category: "Luxury Buses",
    seating: "21+1 to 50 Seater",
    description:
      "Full-size touring coaches engineered for wedding convoys, educational tours, and large group journeys.",
    src: "/images/fleet-luxury-bus.webp",
    alt: "50-seater luxury touring bus by Star Cab's Hyderabad",
    travelTypeHint: "Outstation",
  },
];

const TRUST_INDICATORS = [
  { icon: ShieldCheck, label: "Est. August 6, 2016" },
  { icon: Clock, label: "10+ Years Experience" },
  { icon: Users, label: "5 to 50-Seater Fleet" },
  { icon: CarFront, label: "Luxury & Self-Drive" },
];

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const currentSlide = HERO_SLIDES[activeSlide];

  const goToNext = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const goToPrev = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;
    const timer = setInterval(goToNext, 5500);
    return () => clearInterval(timer);
  }, [prefersReducedMotion, isPaused, goToNext]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    if (startX !== null && endX !== null) {
      const delta = startX - endX;
      if (Math.abs(delta) > 40) {
        if (delta > 0) goToNext();
        else goToPrev();
      }
    }
    touchStartX.current = null;
    setTimeout(() => setIsPaused(false), 3000);
  };

  const handleBookThisCar = () => {
    trackEvent("vehicle_select", {
      vehicle_category: currentSlide.category,
      vehicle_type: currentSlide.category,
      vehicle_name: currentSlide.name,
      trip_type: currentSlide.travelTypeHint,
      button_location: "hero_carousel",
    });
    trackEvent("book_now_click", {
      vehicle_category: currentSlide.category,
      vehicle_name: currentSlide.name,
      trip_type: currentSlide.travelTypeHint,
      button_location: "hero_carousel",
    });

    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("starcabs:select-vehicle", {
          detail: {
            category: currentSlide.category,
            vehicle: currentSlide.name,
            travelType: currentSlide.travelTypeHint,
          },
        })
      );
      const target = document.getElementById("quick-booking");
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      className="relative bg-[#FFFFFF] text-[#252525] pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20 border-b border-[#E6DEC8] overflow-hidden"
      aria-label="Featured Vehicle Showcase"
    >
      {/* Subtle Studio Accent */}
      <div
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-[#C5A059]/8 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-center">
          {/* Left: Brand Headline & Active Vehicle CTA */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E6DEC8] bg-[#FAF8F3] px-4 py-1.5 mb-5">
              <span className="h-2 w-2 rounded-full bg-[#C5A059]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5F6368]">
                Alwal · Secunderabad · Hyderabad
              </span>
            </div>

            <h1 className="font-heading text-3xl min-[380px]:text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight text-[#252525] leading-[1.08]">
              Every Journey.{" "}
              <span className="block font-serif font-normal italic text-[#C5A059] mt-1">
                A Class Apart.
              </span>
            </h1>

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#5F6368]">
              Premium chauffeur-driven cars, self-drive rentals, Tempo
              Travellers, and 50-seater luxury buses serving Hyderabad &amp;
              Telangana since 2016.
            </p>

            {/* Active Slide Details */}
            <div className="mt-6 rounded-2xl border border-[#E6DEC8] bg-[#FAF8F3] p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9C7836]">
                  {currentSlide.category}
                </span>
                <span className="rounded-full border border-[#E6DEC8] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#252525]">
                  {currentSlide.seating}
                </span>
              </div>
              <h2 className="mt-1.5 font-heading text-xl font-semibold text-[#252525]">
                {currentSlide.name}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5F6368]">
                {currentSlide.description}
              </p>
            </div>

            {/* CTAs */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleBookThisCar}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#C5A059] px-6 py-3.5 text-sm font-semibold text-[#252525] transition-all hover:bg-[#9C7836] hover:text-white shadow-xs cursor-pointer"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>Book This Car</span>
              </button>

              <a
                href={BUSINESS.primaryPhoneHref}
                onClick={() =>
                  trackEvent("phone_click", {
                    button_location: "hero_cta",
                    contact_method: "phone",
                    lead_type: "phone_call_initiated",
                  })
                }
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E6DEC8] bg-white px-6 py-3.5 text-sm font-semibold text-[#252525] transition-colors hover:border-[#C5A059] hover:text-[#C5A059]"
              >
                <Phone className="h-4 w-4 text-[#C5A059]" aria-hidden="true" />
                <span>{BUSINESS.primaryPhoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right: Interactive Automotive Studio Carousel */}
          <div
            className="lg:col-span-7"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="relative overflow-hidden rounded-3xl border border-[#E6DEC8] bg-[#FAF8F3] shadow-[0_24px_60px_rgba(32,33,36,0.08)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#FAF8F3] to-[#EFEFEF]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.id}
                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={currentSlide.src}
                      alt={currentSlide.alt}
                      fill
                      priority={activeSlide === 0}
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover object-center"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Prev / Next Navigation Arrows */}
                <button
                  type="button"
                  onClick={() => {
                    setIsPaused(true);
                    goToPrev();
                  }}
                  aria-label="Previous featured vehicle"
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#C5A059]/50 bg-white/95 text-[#9C7836] shadow-md backdrop-blur-md transition-all hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-white cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsPaused(true);
                    goToNext();
                  }}
                  aria-label="Next featured vehicle"
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#C5A059]/50 bg-white/95 text-[#9C7836] shadow-md backdrop-blur-md transition-all hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-white cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Bottom Pagination Bar */}
              <div className="flex items-center justify-between gap-4 border-t border-[#E6DEC8] bg-white px-5 py-3.5">
                <div className="flex items-center gap-2" role="tablist" aria-label="Select featured vehicle">
                  {HERO_SLIDES.map((slide, idx) => {
                    const active = idx === activeSlide;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-label={`View ${slide.name}`}
                        onClick={() => {
                          setIsPaused(true);
                          setActiveSlide(idx);
                        }}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                          active
                            ? "w-7 bg-[#C5A059]"
                            : "w-2 bg-[#D1D5DB] hover:bg-[#9AA0A6]"
                        }`}
                      />
                    );
                  })}
                </div>

                <span className="text-xs font-medium text-[#5F6368]">
                  {activeSlide + 1} / {HERO_SLIDES.length}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-10 pt-8 border-t border-[#E6DEC8] grid grid-cols-2 gap-4 sm:grid-cols-4">
          {TRUST_INDICATORS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#252525]">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E6DEC8] bg-[#FAF8F3] text-[#C5A059]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
