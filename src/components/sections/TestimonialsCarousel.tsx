"use client";

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { VERIFIED_TESTIMONIALS, type Testimonial } from "@/data/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface TestimonialsCarouselProps {
  reviews?: Testimonial[];
}

export function TestimonialsCarousel({
  reviews = VERIFIED_TESTIMONIALS,
}: TestimonialsCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  // Per requirements: keep hidden until genuine verified customer reviews are provided.
  if (!reviews || reviews.length === 0) {
    return null;
  }

  const scrollByCard = (direction: "prev" | "next") => {
    if (!trackRef.current) return;
    const width = trackRef.current.clientWidth;
    trackRef.current.scrollBy({
      left: direction === "next" ? width * 0.8 : -width * 0.8,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-20 lg:py-28 bg-[#08090B] text-[#C1C5CC] border-b border-[#353941]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Client Voices"
            title="Trusted Across"
            accentWord="Every Mile."
          />

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard("prev")}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#353941] bg-[#141619] text-[#F8FAFC] hover:bg-[#F8FAFC] hover:text-white transition-colors"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard("next")}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#353941] bg-[#141619] text-[#F8FAFC] hover:bg-[#F8FAFC] hover:text-white transition-colors"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="mt-10 flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-none"
        >
          {reviews.map((review) => (
            <article
              key={review.id}
              className="min-w-[85%] sm:min-w-[46%] lg:min-w-[31%] snap-start rounded-2xl border border-[#353941] bg-[#141619] p-7 shadow-[0_12px_32px_rgba(16,36,58,0.06)]"
            >
              <Quote className="h-6 w-6 text-[#D4AF37] mb-4" aria-hidden="true" />
              <p className="text-sm sm:text-base leading-relaxed text-[#C1C5CC]">
                &ldquo;{review.quote}&rdquo;
              </p>
              <div className="mt-6 pt-4 border-t border-[#353941]">
                <p className="font-heading text-sm font-semibold text-[#F8FAFC]">
                  {review.author}
                </p>
                <p className="text-xs text-[#C1C5CC]">{review.roleOrTrip}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
