"use client";

import React, { useRef, useState } from "react";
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
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const prefersReducedMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 5,
      rotateY: x * 5,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const whatsappMessage = `Hello Star Cab's, I would like to enquire about pricing and availability for ${vehicle.name}${
    vehicle.seatingCapacity ? ` (${vehicle.seatingCapacity})` : ""
  }.`;

  const enquiryHref = `/contact?vehicle=${encodeURIComponent(
    vehicle.name + (vehicle.seatingCapacity ? ` (${vehicle.seatingCapacity})` : "")
  )}&category=${encodeURIComponent(vehicle.categoryLabel)}#booking`;

  return (
    <motion.article
      ref={cardRef}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.06, 0.35),
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition:
          tilt.rotateX === 0 && tilt.rotateY === 0
            ? "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 0.12s ease-out",
      }}
      className={`group flex flex-col overflow-hidden rounded-2xl border transition-shadow duration-300 ${
        darkSurface
          ? "border-white/10 bg-[#171A20] text-white hover:border-[#C9A86A]/50 hover:shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
          : "border-[#E5E7EB] bg-white text-[#0B0D10] hover:border-[#C9A86A]/60 hover:shadow-[0_20px_50px_rgba(11,13,16,0.08)]"
      }`}
    >
      {/* Image Container with Smooth Hover Zoom */}
      <div
        className={`relative aspect-[4/3] w-full overflow-hidden ${
          vehicle.imageBgClass
            ? vehicle.imageBgClass
            : vehicle.imageFit === "contain"
            ? "bg-white"
            : "bg-[#171A20]"
        }`}
      >
        <Image
          src={vehicle.image}
          alt={vehicle.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={`${
            vehicle.imageFit === "contain"
              ? `object-contain ${vehicle.imageBgClass === "bg-[#0B0D10]" ? "" : "p-4"}`
              : `object-cover ${vehicle.imagePositionClass || "object-center"}`
          } transition-transform duration-700 ease-out group-hover:scale-105`}
        />
        {vehicle.imageFit !== "contain" && (
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10]/70 via-transparent to-transparent opacity-65" />
        )}

        {/* Category & Seating Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="rounded-full bg-[#0B0D10]/80 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#C9A86A] backdrop-blur-md border border-white/10">
            {vehicle.categoryLabel}
          </span>
          {vehicle.seatingCapacity && (
            <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#0B0D10] backdrop-blur-md">
              <Users className="h-3 w-3 text-[#A68649]" aria-hidden="true" />
              {vehicle.seatingCapacity}
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-2">
          <h3
            className={`font-heading text-lg sm:text-xl font-semibold tracking-tight ${
              darkSurface ? "text-white" : "text-[#0B0D10]"
            }`}
          >
            {vehicle.name}
          </h3>
        </div>

        <p
          className={`mt-2.5 text-sm leading-relaxed flex-1 ${
            darkSurface ? "text-[#A3A8B2]" : "text-[#737780]"
          }`}
        >
          {vehicle.summary}
        </p>

        {/* Pricing Notice */}
        <div
          className={`mt-4 pt-4 border-t ${
            darkSurface ? "border-white/10" : "border-[#E5E7EB]"
          }`}
        >
          <p className="text-xs font-medium text-[#C9A86A]">
            Contact for Pricing &amp; Availability
          </p>
        </div>

        {/* Actions */}
        <div className="mt-4 grid grid-cols-1 min-[360px]:grid-cols-2 gap-2.5 sm:gap-3">
          <Link
            href={enquiryHref}
            onClick={() => {
              trackEvent("view_vehicle", {
                vehicle_type: vehicle.categoryLabel,
                vehicle_name: vehicle.name,
                button_location: "vehicle_card",
              });
              trackEvent("select_vehicle", {
                vehicle_type: vehicle.categoryLabel,
                vehicle_name: vehicle.name,
                button_location: "vehicle_card",
              });
            }}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all duration-200 ${
              darkSurface
                ? "bg-[#C9A86A] text-[#0B0D10] hover:bg-[#DEC28B]"
                : "bg-[#0B0D10] text-white hover:bg-[#171A20]"
            }`}
          >
            <span>Enquire Now</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <a
            href={buildWhatsAppUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackEvent("select_vehicle", {
                vehicle_type: vehicle.categoryLabel,
                vehicle_name: vehicle.name,
                button_location: "vehicle_card_whatsapp",
              });
              trackEvent("click_whatsapp", {
                vehicle_type: vehicle.categoryLabel,
                vehicle_name: vehicle.name,
                button_location: "vehicle_card",
                contact_method: "whatsapp",
                lead_type: "whatsapp_enquiry_initiated",
              });
            }}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all duration-200 ${
              darkSurface
                ? "border-white/15 bg-white/5 text-white hover:border-[#C9A86A] hover:text-[#C9A86A]"
                : "border-[#E5E7EB] bg-[#FAFAFA] text-[#0B0D10] hover:border-[#0B0D10]"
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
