"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, CalendarCheck, ShieldCheck, Clock, Users, CarFront } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

interface HeroSlide {
  src: string;
  alt: string;
  caption: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/images/hero-1.webp",
    alt: "Star Cab's flagship executive luxury sedan parked at twilight arrival in Hyderabad",
    caption: "Flagship Chauffeur Sedans",
  },
  {
    src: "/images/luxury-bmw.webp",
    alt: "Premium luxury car collection available for weddings and corporate travel in Hyderabad",
    caption: "BMW, Audi, Mercedes-Benz & Jaguar",
  },
  {
    src: "/images/fleet-luxury-bus.webp",
    alt: "Group travel Tempo Traveller and luxury coach fleet in Secunderabad and Hyderabad",
    caption: "5-Seater Cars to 50-Seater Luxury Buses",
  },
];

const TRUST_INDICATORS = [
  { icon: ShieldCheck, label: "Established Since 2016" },
  { icon: Clock, label: "10+ Years of Experience" },
  { icon: Users, label: "5 to 50-Seater Vehicles" },
  { icon: CarFront, label: "Luxury & Self-Drive Options" },
];

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const bgParallaxRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion || !heroRef.current || !bgParallaxRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(bgParallaxRef.current, {
        yPercent: 16,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, heroRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[92svh] lg:min-h-screen w-full overflow-hidden bg-[#0B0D10] text-white flex flex-col justify-end pt-24 sm:pt-28 pb-10 sm:pb-16"
    >
      {/* Background Cinematic Vehicle Slider with GSAP Parallax */}
      <div
        ref={bgParallaxRef}
        className="absolute inset-0 -top-10 -bottom-10 will-change-transform"
        aria-hidden="true"
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={HERO_SLIDES[activeSlide].src}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.06 }}
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1 }
            }
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={HERO_SLIDES[activeSlide].src}
              alt={HERO_SLIDES[activeSlide].alt}
              fill
              priority={activeSlide === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Editorial Dark Vignettes for Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/55 to-[#0B0D10]/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D10]/90 via-[#0B0D10]/45 to-transparent" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#C9A86A]/40 bg-[#0B0D10]/65 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#C9A86A]" />
            <span className="text-xs font-medium uppercase tracking-[0.22em] text-[#C9A86A]">
              Alwal · Secunderabad · Hyderabad
            </span>
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading text-3xl min-[380px]:text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl leading-[1.06]"
          >
            Every Journey.{" "}
            <span className="block font-serif font-normal italic text-[#C9A86A] mt-1">
              A Class Apart.
            </span>
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-base sm:text-lg lg:text-xl leading-relaxed text-white/85"
          >
            From everyday travel to extraordinary occasions, Star Cab&apos;s offers
            premium cars, self-drive vehicles and luxury buses across Telangana.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.48 }}
            className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
          >
            <MagneticButton className="w-full sm:w-auto">
              <Link
                href="/fleet"
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#C9A86A] px-7 py-3.5 text-sm font-semibold text-[#0B0D10] transition-all duration-300 hover:bg-[#DEC28B] hover:shadow-[0_10px_30px_rgba(201,168,106,0.3)]"
              >
                <span>Explore Our Fleet</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </MagneticButton>

            <MagneticButton className="w-full sm:w-auto">
              <Link
                href="/#booking"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full border border-white/25 bg-[#171A20]/70 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-[#C9A86A] hover:text-[#C9A86A]"
              >
                <CalendarCheck className="h-4 w-4 text-[#C9A86A]" aria-hidden="true" />
                <span>Book Your Ride</span>
              </Link>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Bottom Bar: Trust Indicators + Slide Controls */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-12 lg:mt-16 pt-8 border-t border-white/15 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-8">
            {TRUST_INDICATORS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C9A86A]/40 bg-[#C9A86A]/10 text-[#C9A86A]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-white/90 leading-snug">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Slide Indicators */}
          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <span className="text-xs uppercase tracking-widest text-white/60">
              {HERO_SLIDES[activeSlide].caption}
            </span>
            <div className="flex items-center gap-2" role="tablist" aria-label="Hero showcase slides">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.caption}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeSlide}
                  aria-label={`Show slide ${idx + 1}: ${slide.caption}`}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeSlide
                      ? "w-8 bg-[#C9A86A]"
                      : "w-2 bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
