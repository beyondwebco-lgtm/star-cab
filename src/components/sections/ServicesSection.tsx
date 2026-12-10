"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Car,
  MapPin,
  Plane,
  Briefcase,
  Heart,
  Crown,
  KeyRound,
  Users,
  Compass,
  Bus,
  BusFront,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ICON_MAP: Record<ServiceItem["iconName"], React.ElementType> = {
  Car,
  MapPin,
  Plane,
  Briefcase,
  Heart,
  Crown,
  KeyRound,
  Users,
  Compass,
  Bus,
  BusFront,
  Sparkles,
};

export function ServicesSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-20 lg:py-28 bg-[#FFFFFF] text-[#252525] border-t border-[#E6DEC8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Tailored Travel Solutions"
            title="The Right Ride for"
            accentWord="Every Occasion"
            description="From effortless airport pickups and executive commutes to grand wedding convoys and 50-seater group expeditions."
          />
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#252525] hover:text-[#C5A059] transition-colors shrink-0"
          >
            <span>Explore All Services</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.iconName];
            const enquiryHref = `/contact?category=${encodeURIComponent(
              service.categoryHint
            )}&service=${encodeURIComponent(service.title)}#booking`;

            return (
              <motion.article
                key={service.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(index * 0.04, 0.3),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col justify-between rounded-2xl border border-[#E6DEC8] bg-[#FAF8F3] p-6 transition-all duration-300 hover:border-[#C5A059] hover:bg-white hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(32,33,36,0.06)]"
              >
                <div>
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#E6DEC8] bg-white text-[#252525] transition-colors duration-300 group-hover:border-[#C5A059] group-hover:bg-[#C5A059] group-hover:text-[#252525]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-[#252525]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5F6368]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E6DEC8] flex items-center justify-between">
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#5F6368]">
                    {service.categoryHint}
                  </span>
                  <Link
                    href={enquiryHref}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#252525] group-hover:text-[#C5A059] transition-colors"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-8 text-xs text-[#737780]">
          * Specific service scope, vehicle suitability, and scheduling terms are
          confirmed directly with Star Cab&apos;s prior to dispatch.
        </p>
      </div>
    </section>
  );
}
