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
    id: "hero-mercedes",
    name: "Mercedes-Benz",
    category: "Luxury Cars",
    seating: "Chauffeur Standard",
    description:
      "Timeless chauffeur-driven poise tailored for milestone celebrations, diplomatic guests, and executive travel.",
    src: "/images/luxury-mercedes.webp",
    alt: "Mercedes-Benz luxury sedan available through Star Cab's Hyderabad",
    travelTypeHint: "Local Rental",
    sectionBgClass: "bg-gradient-to-br from-[#F8F1E4] via-[#F4E9D4] to-[#F1E4CB]",
    stageBgClass: "bg-gradient-to-b from-[#FDF9F1] via-[#F1E4CB] to-[#E6D4B3]",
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
    sectionBgClass: "bg-gradient-to-br from-[#F8F1E4] via-[#EFE7D9] to-[#E7DFD2]",
    stageBgClass: "bg-gradient-to-b from-[#F8F1E4] via-[#EAE5DC] to-[#D9DFEA]",
  },
  {
    id: "hero-bentley",
    name: "Bentley",
    category: "Luxury Cars",
    seating: "Ultra-Luxury",
    description:
      "Bespoke grand touring presence reserved for extraordinary wedding entries and red-carpet arrivals.",
    src: "/images/luxury-bentley.webp",
    alt: "Bentley ultra-luxury grand tourer available in Hyderabad",
    travelTypeHint: "Round Trip",
    sectionBgClass: "bg-gradient-to-br from-[#F8F1E4] via-[#F1E4CB] to-[#E8D6B5]",
    stageBgClass: "bg-gradient-to-b from-[#FDF9F1] via-[#F1E4CB] to-[#DFCAA4]",
  },
  {
    id: "hero-fortuner",
    name: "Toyota Fortuner",
    category: "SUVs & MPVs",
    seating: "Executive SUV",
    description:
      "Commanding full-size SUV offering road presence and comfort for VIP travel, events, and Telangana highways.",
    src: "/images/fleet-fortuner.webp",
    alt: "Toyota Fortuner SUV for corporate and wedding travel in Hyderabad",
    travelTypeHint: "Outstation",
    sectionBgClass: "bg-gradient-to-br from-[#F8F1E4] via-[#ECE7DC] to-[#E2E4EC]",
    stageBgClass: "bg-gradient-to-b from-[#F8F1E4] via-[#EFEAE0] to-[#DCE2EE]",
    imageFit: "contain",
  },
  {
    id: "hero-crysta",
    name: "Toyota Innova Crysta (7+1)",
    category: "SUVs & MPVs",
    seating: "6+1 & 7+1 Seater",
    description:
      "Spacious executive MPV built for effortless RGIA airport transfers, family tours, and long-distance comfort.",
    src: "/images/fleet-innova-crysta.webp",
    alt: "Toyota Innova Crysta 7+1 seater MPV in Hyderabad",
    travelTypeHint: "Outstation",
    sectionBgClass: "bg-gradient-to-br from-[#F8F1E4] via-[#F5EAD5] to-[#F1E4CB]",
    stageBgClass: "bg-gradient-to-b from-[#FDF9F1] via-[#F8F1E4] to-[#F1E4CB]",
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
      className={`relative text-[#14182B] pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 border-b border-[#D4A24A]/35 overflow-hidden transition-colors duration-700 ${currentSlide.sectionBgClass}`}
      aria-label="Featured Vehicle Showcase"
    >
      {/* Soft Royal Blue Glow Behind Slider */}
      <div
        className="pointer-events-none absolute top-12 right-4 h-[460px] w-[460px] rounded-full bg-[#1D3A8A]/14 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-center">
          {/* Left: Editorial Luxury Copy & Animated Vehicle Details */}
          <div className="lg:col-span-5">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#D4A24A]" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#85580F]">
                Alwal · Secunderabad · Hyderabad
              </span>
            </div>

            <h1 className="font-serif text-4xl min-[380px]:text-5xl sm:text-6xl font-medium tracking-tight text-[#14182B] leading-[1.06]">
              Every Journey.{" "}
              <span className="block italic font-normal bg-gradient-to-r from-[#85580F] via-[#B47D24] to-[#85580F] bg-clip-text text-transparent mt-1">
                A Class Apart.
              </span>
            </h1>

            {/* Animated Active Vehicle Metadata */}
            <div className="mt-7 min-h-[126px] border-l-2 border-[#D4A24A] pl-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#85580F]">
                      {currentSlide.category}
                    </span>
                    <span className="text-[#D4A24A]">•</span>
                    <span className="text-[11px] font-medium text-[#4A5168]">
                      {currentSlide.seating}
                    </span>
                  </div>
                  <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-medium text-[#14182B]">
                    {currentSlide.name}
                  </h2>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#4A5168]">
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
                className="btn-gold-shine inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-4 text-sm font-semibold shadow-sm cursor-pointer"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>Book Your Ride</span>
              </button>

              <Link
                href="/fleet"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0D1838]/35 bg-transparent px-7 py-4 text-sm font-semibold text-[#0D1838] transition-all duration-300 hover:bg-[#0D1838] hover:text-[#F8F1E4]"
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
            <div className="relative overflow-hidden rounded-2xl border border-[#D4A24A]/45 bg-[#FDF9F1] shadow-[0_28px_70px_rgba(13,24,56,0.12)]">
              <div
                className={`relative aspect-[16/11] w-full overflow-hidden transition-colors duration-700 ${currentSlide.stageBgClass}`}
              >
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
                          ? "object-contain p-6 sm:p-10"
                          : "object-cover object-center"
                      }
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Subtle Studio Floor Shadow Underneath Vehicle */}
                <div
                  className="pointer-events-none absolute inset-x-10 bottom-3 h-7 rounded-[100%] bg-[#0D1838]/20 blur-xl"
                  aria-hidden="true"
                />

                {/* Editorial Slide Counter Badge */}
                <div className="absolute top-4 right-4 z-10 rounded-full border border-[#D4A24A]/45 bg-[#0D1838]/90 px-3.5 py-1.5 text-xs font-semibold tracking-[0.18em] text-[#F8F1E4] backdrop-blur-md">
                  <span className="text-[#D4A24A]">{formattedIndex}</span>
                  <span className="mx-1.5 text-[#D4A24A]/60">/</span>
                  <span>{formattedTotal}</span>
                </div>

                {/* Prev / Next Gold Arrows */}
                <button
                  type="button"
                  onClick={() => {
                    setIsPaused(true);
                    goToPrev();
                  }}
                  aria-label="Previous featured vehicle"
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#D4A24A]/60 bg-[#FDF9F1]/95 text-[#85580F] shadow-md backdrop-blur-md transition-all hover:border-[#D4A24A] hover:bg-[#D4A24A] hover:text-[#0D1838] cursor-pointer"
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
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#D4A24A]/60 bg-[#FDF9F1]/95 text-[#85580F] shadow-md backdrop-blur-md transition-all hover:border-[#D4A24A] hover:bg-[#D4A24A] hover:text-[#0D1838] cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Bottom Gold Pagination Bar */}
              <div className="flex items-center justify-between gap-4 border-t border-[#D4A24A]/35 bg-[#FDF9F1] px-5 py-3.5">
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
                            ? "w-8 bg-[#D4A24A]"
                            : "w-2 bg-[#D4A24A]/35 hover:bg-[#D4A24A]/70"
                        }`}
                      />
                    );
                  })}
                </div>

                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0D1838]">
                  {currentSlide.name}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Trust Strip */}
        <div className="mt-12 pt-8 border-t border-[#D4A24A]/35 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {TRUST_INDICATORS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-3 text-xs sm:text-sm font-medium text-[#14182B]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D4A24A]/40 bg-[#FDF9F1] text-[#85580F]">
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
