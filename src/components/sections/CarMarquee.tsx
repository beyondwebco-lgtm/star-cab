"use client";

import React from "react";
import { Car } from "lucide-react";

const MARQUEE_ITEMS = [
  "BMW",
  "Audi",
  "Mercedes-Benz",
  "Jaguar",
  "Bentley",
  "Toyota Fortuner",
  "Innova Crysta",
  "Tempo Traveller",
  "Luxury Bus",
] as const;

function MarqueeTrack() {
  return (
    <div className="flex items-center shrink-0">
      {MARQUEE_ITEMS.map((item) => (
        <span key={item} className="inline-flex items-center">
          <span className="whitespace-nowrap px-4 sm:px-6 text-[10px] md:text-[11px] font-medium uppercase tracking-[0.22em] text-[#FFFFFF]">
            {item}
          </span>
          <Car
            className="h-3 w-3 shrink-0 text-[#C5A059]"
            aria-hidden="true"
          />
        </span>
      ))}
    </div>
  );
}

export function CarMarquee() {
  return (
    <div
      className="marquee-container relative h-[34px] md:h-[42px] w-full overflow-hidden border-y border-[#C5A059] bg-gradient-to-r from-[#10243A] via-[#1E3A8A] to-[#10243A] flex items-center"
      aria-label="Featured Vehicle Marques"
    >
      <div className="w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="animate-marquee items-center">
          <MarqueeTrack />
          <MarqueeTrack />
        </div>
      </div>
    </div>
  );
}
