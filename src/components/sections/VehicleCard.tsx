"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle, ArrowUpRight, Users } from "lucide-react";
import type { Vehicle } from "@/data/fleet";
import { buildWhatsAppUrl } from "@/data/business";
import { trackEvent } from "@/lib/analytics";

interface VehicleCardProps {
  vehicle: Vehicle;
  index?: number;
  darkSurface?: boolean;
}

export function VehicleCard({
  vehicle,
  index = 0,
  darkSurface = false,
}: VehicleCardProps) {
  const prefersReducedMotion = useReducedMotion();

  const whatsappMessage = `Hello Star Cab's, I would like to enquire about pricing and availability for ${vehicle.name}${
    vehicle.seatingCapacity ? ` (${vehicle.seatingCapacity})` : ""
  }.`;

  const enquiryHref = `/#quick-booking?vehicle=${encodeURIComponent(
    vehicle.name + (vehicle.seatingCapacity ? ` (${vehicle.seatingCapacity})` : "")
  )}&category=${encodeURIComponent(vehicle.categoryLabel)}`;

  const studioBackdrop = darkSurface
    ? "bg-gradient-to-b from-[#2A2E35] via-[#202328] to-[#141619]"
    : vehicle.imageBgClass || "bg-gradient-to-b from-[#2A2E35] via-[#202328] to-[#141619]";

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.6,
        delay: Math.min(index * 0.08, 0.4),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col w-full overflow-hidden rounded-xl border border-[#353941] bg-[#141619] text-[#F8FAFC] shadow-[0_18px_40px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37] hover:shadow-[0_20px_48px_rgba(212,175,55,0.16)]"
    >
      {/* Image Container */}
      <div
        className={`relative w-full overflow-hidden ${
          vehicle.categoryId === "buses" || vehicle.categoryId === "tempo"
            ? "aspect-[16/10]"
            : "aspect-[4/3]"
        } ${studioBackdrop}`}
      >
        <Image
          src={vehicle.image}
          alt={vehicle.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain p-3 sm:p-4 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />

        {/* Category & Seating Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="rounded-full border border-[#D4AF37]/50 bg-[#08090B]/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#F5D780] backdrop-blur-md">
            {vehicle.categoryLabel}
          </span>
          {vehicle.seatingCapacity && (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#353941] bg-[#08090B] px-3 py-1 text-[11px] font-bold text-[#F8FAFC]">
              <Users className="h-3 w-3 text-[#D4AF37]" aria-hidden="true" />
              {vehicle.seatingCapacity}
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#F8FAFC]">
          {vehicle.name}
        </h3>

        <p className="mt-2.5 text-sm sm:text-base font-medium leading-relaxed flex-1 text-[#C1C5CC]">
          {vehicle.summary}
        </p>

        {/* Pricing Notice */}
        <div className="mt-4 pt-4 border-t border-[#353941]">
          <p className="text-xs sm:text-sm font-bold text-[#F5D780]">
            Contact for Pricing &amp; Availability
          </p>
        </div>

        {/* Actions */}
        <div className="mt-4 grid grid-cols-1 min-[360px]:grid-cols-2 gap-2.5 sm:gap-3">
          <Link
            href={enquiryHref}
            onClick={() => {
              trackEvent("view_vehicle", {
                vehicle_category: vehicle.categoryLabel,
                vehicle_type: vehicle.categoryLabel,
                vehicle_name: vehicle.name,
                button_location: "vehicle_card",
              });
              trackEvent("vehicle_select", {
                vehicle_category: vehicle.categoryLabel,
                vehicle_type: vehicle.categoryLabel,
                vehicle_name: vehicle.name,
                button_location: "vehicle_card",
              });
              trackEvent("book_now_click", {
                vehicle_category: vehicle.categoryLabel,
                vehicle_name: vehicle.name,
                button_location: "vehicle_card",
              });
            }}
            className="btn-gold-shine inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-xs sm:text-sm font-bold"
          >
            <span>Enquire Now</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <a
            href={buildWhatsAppUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackEvent("vehicle_select", {
                vehicle_category: vehicle.categoryLabel,
                vehicle_type: vehicle.categoryLabel,
                vehicle_name: vehicle.name,
                button_location: "vehicle_card_whatsapp",
              });
              trackEvent("whatsapp_click", {
                vehicle_category: vehicle.categoryLabel,
                vehicle_type: vehicle.categoryLabel,
                vehicle_name: vehicle.name,
                button_location: "vehicle_card",
                contact_method: "whatsapp",
                lead_type: "whatsapp_enquiry_initiated",
              });
            }}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#353941] bg-[#202328] px-4 py-3 text-xs sm:text-sm font-bold text-[#F8FAFC] transition-all duration-200 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#08090B]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}
