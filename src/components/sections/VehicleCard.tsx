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
    ? "bg-gradient-to-b from-[#182B5C] to-[#111E42]"
    : vehicle.imageBgClass || "bg-gradient-to-b from-[#F8F1E4] to-[#F1E4CB]";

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
      className={`group flex flex-col shrink-0 w-[82vw] sm:w-auto snap-start overflow-hidden rounded-xl border transition-all duration-300 hover:-translate-y-1 hover:border-[#D4A24A] ${
        darkSurface
          ? "border-[#D4A24A]/35 bg-[#13224D] text-[#F8F1E4] shadow-[0_18px_40px_rgba(5,10,28,0.4)] hover:shadow-[0_20px_48px_rgba(212,162,74,0.2)]"
          : "border-[#D4A24A]/40 bg-[#FDF9F1] text-[#14182B] shadow-[0_16px_38px_rgba(13,24,56,0.07)] hover:shadow-[0_20px_48px_rgba(212,162,74,0.18)]"
      }`}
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
          <span
            className={`rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] backdrop-blur-md ${
              darkSurface
                ? "border-[#D4A24A]/45 bg-[#0D1838]/90 text-[#D4A24A]"
                : "border-[#D4A24A]/45 bg-[#FDF9F1]/95 text-[#85580F]"
            }`}
          >
            {vehicle.categoryLabel}
          </span>
          {vehicle.seatingCapacity && (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#D4A24A]/45 bg-[#0D1838] px-3 py-1 text-[11px] font-semibold text-[#D4A24A] backdrop-blur-md">
              <Users className="h-3 w-3 text-[#D4A24A]" aria-hidden="true" />
              {vehicle.seatingCapacity}
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3
          className={`font-serif text-xl sm:text-[22px] font-medium tracking-tight ${
            darkSurface ? "text-[#F8F1E4]" : "text-[#14182B]"
          }`}
        >
          {vehicle.name}
        </h3>

        <p
          className={`mt-2.5 text-sm leading-relaxed flex-1 ${
            darkSurface ? "text-[#F8F1E4]/80" : "text-[#4A5168]"
          }`}
        >
          {vehicle.summary}
        </p>

        {/* Pricing Notice */}
        <div
          className={`mt-4 pt-4 border-t ${
            darkSurface ? "border-[#D4A24A]/25" : "border-[#D4A24A]/30"
          }`}
        >
          <p
            className={`text-xs font-semibold ${
              darkSurface ? "text-[#D4A24A]" : "text-[#85580F]"
            }`}
          >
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
            className="btn-gold-shine inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold"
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
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all duration-200 ${
              darkSurface
                ? "border-[#D4A24A]/45 bg-[#0D1838]/60 text-[#F8F1E4] hover:border-[#D4A24A] hover:bg-[#D4A24A] hover:text-[#0D1838]"
                : "border-[#0D1838]/35 bg-transparent text-[#0D1838] hover:bg-[#0D1838] hover:text-[#F8F1E4]"
            }`}
          >
            <MessageCircle className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}
