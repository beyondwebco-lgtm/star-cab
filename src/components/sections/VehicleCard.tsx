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
}: VehicleCardProps) {
  const prefersReducedMotion = useReducedMotion();

  const whatsappMessage = `Hello Star Cab's, I would like to enquire about pricing and availability for ${vehicle.name}${
    vehicle.seatingCapacity ? ` (${vehicle.seatingCapacity})` : ""
  }.`;

  const enquiryHref = `/#quick-booking?vehicle=${encodeURIComponent(
    vehicle.name + (vehicle.seatingCapacity ? ` (${vehicle.seatingCapacity})` : "")
  )}&category=${encodeURIComponent(vehicle.categoryLabel)}`;

  const categoryBackdropMap: Record<string, string> = {
    sedans: "bg-gradient-to-b from-[#EEF3F8] to-[#E5EBF2]",
    suvs: "bg-gradient-to-b from-[#EDF2F7] to-[#E0E8F1]",
    luxury: "bg-gradient-to-b from-[#FAF5EB] to-[#F5EFE6]",
    tempo: "bg-gradient-to-b from-[#F4EFE6] to-[#EAE0D0]",
    buses: "bg-gradient-to-b from-[#EBF0F6] to-[#DCE4EE]",
  };

  const studioBackdrop =
    vehicle.imageBgClass || categoryBackdropMap[vehicle.categoryId] || "bg-[#FAF8F3]";

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.05, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col shrink-0 w-[82vw] sm:w-auto snap-start overflow-hidden rounded-xl border border-[#D9C5AC]/80 bg-white text-[#252525] transition-all duration-300 hover:border-[#C5A059] hover:shadow-[0_18px_45px_rgba(20,43,66,0.09)]"
    >
      {/* Image Container */}
      <div
        className={`relative aspect-[4/3] w-full overflow-hidden ${studioBackdrop}`}
      >
        <Image
          src={vehicle.image}
          alt={vehicle.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={`${
            vehicle.imageFit === "contain"
              ? "object-contain p-4"
              : `object-cover ${vehicle.imagePositionClass || "object-center"}`
          } transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
        />

        {/* Category & Seating Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="rounded-full border border-[#E6DEC8] bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C5A059] backdrop-blur-md">
            {vehicle.categoryLabel}
          </span>
          {vehicle.seatingCapacity && (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#E6DEC8] bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#252525] backdrop-blur-md">
              <Users className="h-3 w-3 text-[#C5A059]" aria-hidden="true" />
              {vehicle.seatingCapacity}
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-serif text-xl sm:text-[22px] font-medium tracking-tight text-[#252525]">
          {vehicle.name}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed flex-1 text-[#5F6368]">
          {vehicle.summary}
        </p>

        {/* Pricing Notice */}
        <div className="mt-4 pt-4 border-t border-[#E6DEC8]">
          <p className="text-xs font-semibold text-[#C5A059]">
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
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#C5A059] px-4 py-2.5 text-xs font-semibold text-[#252525] transition-all duration-200 hover:bg-[#9C7836] hover:text-white"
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
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E6DEC8] bg-[#FAF8F3] px-4 py-2.5 text-xs font-semibold text-[#252525] transition-all duration-200 hover:border-[#C5A059]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}
