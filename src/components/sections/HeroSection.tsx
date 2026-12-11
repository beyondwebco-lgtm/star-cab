"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  CarFront,
  ChevronLeft,
  ChevronRight,
  Clock,
  ShieldCheck,
  Users,
} from "lucide-react";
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
  sectionBgClass: string;
  stageBgClass: string;
  imageFit?: "cover" | "contain";
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "hero-crysta",
    name: "Toyota Innova Crysta (7+1)",
    category: "SUVs & MPVs",
    seating: "6+1 & 7+1 Seater",
    description:
      "Spacious executive MPV built for effortless RGIA airport transfers, family tours, and long-distance comfort across India.",
    src: "/images/fleet-innova-crysta.webp",
    alt: "White Toyota Innova Crysta 7+1 seater MPV at an Indian hotel portico",
    travelTypeHint: "Outstation",
    sectionBgClass: "bg-gradient-to-br from-[#08090B] via-[#101216] to-[#141619]",
    stageBgClass: "bg-gradient-to-b from-[#2A2E35] via-[#202328] to-[#141619]",
    imageFit: "cover",
  },
  {
    id: "hero-dzire",
    name: "Maruti Suzuki Dzire",
    category: "Sedan Cars",
    seating: "4+1 Seater",
    description:
      "India's most trusted executive sedan for daily Hyderabad city rides, Alwal & Secunderabad commutes, and airport pickups.",
    src: "/images/fleet-dzire.webp",
    alt: "White Indian-spec Maruti Suzuki Dzire sedan for Hyderabad cab rentals",
    travelTypeHint: "Local Rental",
    sectionBgClass: "bg-gradient-to-br from-[#08090B] via-[#12151B] to-[#1A1D24]",
    stageBgClass: "bg-gradient-to-b from-[#2A2E35] via-[#202328] to-[#141619]",
    imageFit: "cover",
  },
  {
    id: "hero-mercedes",
    name: "Mercedes-Benz",
    category: "Luxury Cars",
    seating: "Chauffeur Standard",
    description:
      "Timeless chauffeur-driven poise tailored for milestone celebrations, diplomatic guests, and executive travel.",
    src: "/images/hero-1.webp",
    alt: "Mercedes-Benz luxury sedan available through Star Cab's Hyderabad",
    travelTypeHint: "Local Rental",
    sectionBgClass: "bg-gradient-to-br from-[#08090B] via-[#101216] to-[#141619]",
    stageBgClass: "bg-gradient-to-b from-[#2A2E35] via-[#202328] to-[#141619]",
    imageFit: "cover",
  },
  {
    id: "hero-bmw",
    name: "BMW",
    category: "Luxury Cars",
    seating: "Chauffeur Prestige",
    description:
      "Executive German precision crafted for weddings, VIP arrivals, and corporate delegations across Hyderabad.",
    src: "/images/luxury-bmw.webp",
    alt: "BMW luxury car available for chauffeur-driven travel in Hyderabad",
    travelTypeHint: "Round Trip",
    sectionBgClass: "bg-gradient-to-br from-[#08090B] via-[#12151B] to-[#1A1D24]",
    stageBgClass: "bg-gradient-to-b from-[#2D323B] via-[#202328] to-[#141619]",
    imageFit: "cover",
  },
  {
    id: "hero-luxury-bus",
    name: "50-Seater Luxury Bus",
    category: "Luxury Buses",
    seating: "40 & 50 Seater",
    description:
      "Spacious air-conditioned touring coaches ideal for Indian wedding convoys, corporate outings, and pilgrimage tours.",
    src: "/images/fleet-luxury-bus.webp",
    alt: "Luxury touring bus available for group travel in Hyderabad and Telangana",
    travelTypeHint: "Outstation",
    sectionBgClass: "bg-gradient-to-br from-[#08090B] via-[#101216] to-[#141619]",
    stageBgClass: "bg-gradient-to-b from-[#2A2E35] via-[#202328] to-[#141619]",
    imageFit: "contain",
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
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const touchStartX = useRef<number | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const currentSlide = HERO_SLIDES[activeSlide];
  const formattedIndex = String(activeSlide + 1).padStart(2, "0");
  const formattedTotal = String(HERO_SLIDES.length).padStart(2, "0");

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

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !stageRef.current) return;
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) {
      return;
    }
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * -14, y: ny * -8 });
  };

  const handleMouseLeaveStage = () => {
    setParallax({ x: 0, y: 0 });
    setIsPaused(false);
  };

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

  const handleBookYourRide = () => {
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
      className={`relative text-[#F8FAFC] pt-24 pb-10 sm:pt-28 sm:pb-14 lg:pt-32 lg:pb-18 border-b border-[#353941] overflow-hidden transition-colors duration-700 ${currentSlide.sectionBgClass}`}
      aria-label="Featured Vehicle Showcase"
    >
      {/* Subtle Gold & Silver Rim Lighting Behind Slider */}
      <div
        className="pointer-events-none absolute top-10 right-6 h-[460px] w-[460px] rounded-full bg-[#D4AF37]/12 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-16 left-1/4 h-[320px] w-[320px] rounded-full bg-[#94A3B8]/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-center">
          {/* Left: Editorial Luxury Copy & Animated Vehicle Details */}
          <div className="lg:col-span-5">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#D4AF37]" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#F5D780]">
                Alwal · Secunderabad · Hyderabad
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[64px] font-bold tracking-tight text-[#F8FAFC] leading-[1.08]">
              Every Journey.{" "}
              <span className="block font-bold text-[#D4AF37] mt-1">
                A Class Apart.
              </span>
            </h1>

            {/* Animated Active Vehicle Metadata */}
            <div className="mt-6 sm:mt-8 min-h-[110px] sm:min-h-[128px] border-l-4 border-[#D4AF37] pl-4 sm:pl-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
                      {currentSlide.category}
                    </span>
                    <span className="text-[#D4AF37] font-bold">•</span>
                    <span className="text-xs sm:text-sm font-semibold text-[#C1C5CC]">
                      {currentSlide.seating}
                    </span>
                  </div>
                  <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F8FAFC]">
                    {currentSlide.name}
                  </h2>
                  <p className="mt-2 text-base sm:text-lg font-medium leading-relaxed text-[#C1C5CC]">
                    {currentSlide.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Prominent CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
              <button
                type="button"
                onClick={handleBookYourRide}
                className="btn-gold-shine inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-4 text-base font-bold shadow-sm cursor-pointer"
              >
                <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                <span>Book Your Ride</span>
              </button>

              <Link
                href="/fleet"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#D4AF37]/60 bg-[#141619] px-7 py-4 text-base font-bold text-[#F8FAFC] transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#08090B]"
              >
                <span>Explore Fleet</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right: Cinematic Automotive Studio Carousel */}
          <div
            ref={stageRef}
            className="lg:col-span-7"
            onMouseEnter={() => setIsPaused(true)}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeaveStage}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="relative overflow-hidden rounded-2xl border border-[#353941] bg-[#141619] shadow-[0_28px_70px_rgba(0,0,0,0.65)]">
              <div
                className={`relative aspect-[16/11] w-full overflow-hidden transition-colors duration-700 ${currentSlide.stageBgClass}`}
              >
                {/* Studio Rim Light Behind Vehicle */}
                <div
                  className="pointer-events-none absolute inset-x-12 top-6 h-40 rounded-full bg-[#F8FAFC]/10 blur-3xl"
                  aria-hidden="true"
                />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
                      transition: "transform 0.25s ease-out",
                    }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={currentSlide.src}
                      alt={currentSlide.alt}
                      fill
                      priority={activeSlide === 0}
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className={
                        currentSlide.imageFit === "contain"
                          ? "object-contain p-3 sm:p-5"
                          : "object-cover object-center"
                      }
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Subtle Studio Floor Shadow Underneath Vehicle */}
                <div
                  className="pointer-events-none absolute inset-x-10 bottom-3 h-7 rounded-[100%] bg-[#08090B]/55 blur-xl"
                  aria-hidden="true"
                />

                {/* Editorial Slide Counter Badge */}
                <div className="absolute top-4 right-4 z-10 rounded-full border border-[#D4AF37]/60 bg-[#08090B]/90 px-3.5 py-1.5 text-xs font-bold tracking-[0.18em] text-[#F8FAFC] backdrop-blur-md">
                  <span className="text-[#F5D780]">{formattedIndex}</span>
                  <span className="mx-1.5 text-[#C1C5CC]">/</span>
                  <span>{formattedTotal}</span>
                </div>

                {/* Prev / Next Arrows */}
                <button
                  type="button"
                  onClick={() => {
                    setIsPaused(true);
                    goToPrev();
                  }}
                  aria-label="Previous featured vehicle"
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#08090B]/90 text-[#F5D780] shadow-md backdrop-blur-md transition-all hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#08090B] cursor-pointer"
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
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#08090B]/90 text-[#F5D780] shadow-md backdrop-blur-md transition-all hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#08090B] cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Bottom Pagination Bar */}
              <div className="flex items-center justify-between gap-4 border-t border-[#353941] bg-[#141619] px-5 py-3.5">
                <div
                  className="flex items-center gap-2"
                  role="tablist"
                  aria-label="Select featured vehicle"
                >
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
                            ? "w-8 bg-[#D4AF37]"
                            : "w-2 bg-[#353941] hover:bg-[#D4AF37]/70"
                        }`}
                      />
                    );
                  })}
                </div>

                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F5D780]">
                  {currentSlide.name}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Trust Strip */}
        <div className="mt-12 pt-8 border-t border-[#353941] grid grid-cols-2 gap-4 sm:grid-cols-4">
          {TRUST_INDICATORS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-3 text-sm sm:text-base font-bold text-[#F8FAFC]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#141619] text-[#D4AF37]">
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
