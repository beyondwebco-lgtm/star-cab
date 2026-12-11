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
    ? "bg-gradient-to-b from-[#173352] to-[#10243A]"
    : vehicle.imageBgClass || "bg-[#F1F5F9]";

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
      className={`group flex flex-col w-full overflow-hidden rounded-xl border transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB] ${
        darkSurface
          ? "border-[#1E3A5F] bg-[#132B45] text-[#FFFFFF] shadow-[0_18px_40px_rgba(16,36,58,0.4)] hover:shadow-[0_20px_48px_rgba(37,99,235,0.22)]"
          : "border-slate-200 bg-[#FFFFFF] text-[#1E293B] shadow-[0_12px_32px_rgba(16,36,58,0.06)] hover:shadow-[0_18px_40px_rgba(37,99,235,0.12)]"
      }`}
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
          <span
            className={`rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] backdrop-blur-md ${
              darkSurface
                ? "border-[#C5A059]/50 bg-[#10243A]/90 text-[#C5A059]"
                : "border-slate-200 bg-[#FFFFFF]/95 text-[#10243A]"
            }`}
          >
            {vehicle.categoryLabel}
          </span>
          {vehicle.seatingCapacity && (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#10243A] bg-[#10243A] px-3 py-1 text-[11px] font-semibold text-[#FFFFFF]">
              <Users className="h-3 w-3 text-[#C5A059]" aria-hidden="true" />
              {vehicle.seatingCapacity}
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3
          className={`font-serif text-xl sm:text-2xl font-bold tracking-tight ${
            darkSurface ? "text-[#FFFFFF]" : "text-[#10243A]"
          }`}
        >
          {vehicle.name}
        </h3>

        <p
          className={`mt-2.5 text-sm sm:text-base font-medium leading-relaxed flex-1 ${
            darkSurface ? "text-[#F1F5F9]" : "text-[#1E293B]"
          }`}
        >
          {vehicle.summary}
        </p>

        {/* Pricing Notice */}
        <div
          className={`mt-4 pt-4 border-t ${
            darkSurface ? "border-[#1E3A5F]" : "border-slate-200"
          }`}
        >
          <p
            className={`text-xs sm:text-sm font-bold ${
              darkSurface ? "text-[#C5A059]" : "text-[#2563EB]"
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
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-4 py-3 text-xs sm:text-sm font-bold transition-all duration-200 ${
              darkSurface
                ? "border-[#C5A059]/60 bg-[#10243A] text-[#FFFFFF] hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#10243A]"
                : "border-[#10243A] bg-transparent text-[#10243A] hover:bg-[#10243A] hover:text-white"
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
