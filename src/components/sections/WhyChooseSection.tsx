"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Award,
  CalendarCheck,
  Car,
  Crown,
  KeyRound,
  Users,
  MessageSquareCheck,
  MapPin,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

function AnimatedCounter({
  target,
  startFrom = 0,
  suffix = "",
}: {
  target: number;
  startFrom?: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [hasStarted, setHasStarted] = useState(false);
  const [value, setValue] = useState(prefersReducedMotion ? target : startFrom);

  useEffect(() => {
    if (prefersReducedMotion || hasStarted) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setHasStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion, hasStarted]);

  useEffect(() => {
    if (!hasStarted || prefersReducedMotion) return;
    const duration = 1500;
    const startTime = performance.now();

    let raf = 0;
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(startFrom + (target - startFrom) * eased));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [hasStarted, startFrom, target, prefersReducedMotion]);

  return (
    <span ref={ref}>
      {prefersReducedMotion ? target : value}
      {suffix}
    </span>
  );
}

const REASONS = [
  {
    icon: Award,
    title: "10+ Years of Experience",
    description:
      "Over a decade of dependable automotive hospitality across Hyderabad and Telangana.",
    metric: { value: 10, suffix: "+ Years" },
  },
  {
    icon: CalendarCheck,
    title: "Established Since 2016",
    description:
      "Serving families, corporates, and event planners continuously since 6th August 2016.",
    metric: { value: 2016, suffix: "" },
  },
  {
    icon: Car,
    title: "Wide Range of Vehicles",
    description:
      "From compact sedans and spacious MPVs to prestige luxury saloons and full-size buses.",
    metric: { value: 50, suffix: " Max Seats" },
  },
  {
    icon: Crown,
    title: "Luxury Travel Options",
    description:
      "BMW, Audi, Mercedes-Benz, Jaguar, and Bentley marques available for executive & wedding travel.",
  },
  {
    icon: KeyRound,
    title: "Self-Drive Car Rentals",
    description:
      "Flexible self-drive options subject to direct vehicle eligibility and document confirmation.",
  },
  {
    icon: Users,
    title: "Small & Large Group Transport",
    description:
      "Seamless scaling from 5-seater cars and 12+1 Tempo Travellers up to 50-seater luxury coaches.",
  },
  {
    icon: MessageSquareCheck,
    title: "Convenient Booking Enquiries",
    description:
      "Direct phone and structured WhatsApp enquiry workflows for clear, responsive coordination.",
  },
  {
    icon: MapPin,
    title: "Hyderabad-Based Travel Services",
    description:
      "Rooted in Alwal & Secunderabad with local expertise across city and outstation corridors.",
  },
];

export function WhyChooseSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative py-20 lg:py-28 bg-[#0D1838] text-[#F8F1E4] overflow-hidden">
      <div
        className="pointer-events-none absolute -top-28 right-0 h-80 w-80 rounded-full bg-[#1D3A8A]/35 blur-[130px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The Star Cab's Standard"
          title="Why Choose"
          accentWord="Star Cab's?"
          description="Built on punctuality, authentic service, and a versatile fleet engineered for every scale of travel."
          theme="dark"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: Math.min(idx * 0.08, 0.4),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-2xl border border-[#D4A24A]/35 bg-[#13224D] p-6 shadow-[0_16px_38px_rgba(5,10,28,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D4A24A] hover:shadow-[0_20px_48px_rgba(212,162,74,0.18)]"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4A24A]/45 bg-[#0D1838] text-[#D4A24A]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  {reason.metric && (
                    <span className="font-heading text-lg font-semibold text-[#D4A24A]">
                      <AnimatedCounter
                        target={reason.metric.value}
                        startFrom={reason.metric.value === 2016 ? 2000 : 0}
                        suffix={reason.metric.suffix}
                      />
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-lg font-medium text-[#F8F1E4]">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F8F1E4]/80">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
