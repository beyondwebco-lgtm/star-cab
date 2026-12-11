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
    <section className="py-20 lg:py-28 bg-[#F8F1E4] text-[#14182B] border-b border-[#D4A24A]/30">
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
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0D1838]/30 bg-[#FDF9F1] text-[#0D1838] hover:bg-[#0D1838] hover:text-[#F8F1E4]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard("next")}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0D1838]/30 bg-[#FDF9F1] text-[#0D1838] hover:bg-[#0D1838] hover:text-[#F8F1E4]"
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
              className="min-w-[85%] sm:min-w-[46%] lg:min-w-[31%] snap-start rounded-2xl border border-[#D4A24A]/40 bg-[#FDF9F1] p-7 shadow-[0_16px_38px_rgba(13,24,56,0.07)]"
            >
              <Quote className="h-6 w-6 text-[#D4A24A] mb-4" aria-hidden="true" />
              <p className="text-sm sm:text-base leading-relaxed text-[#4A5168]">
                &ldquo;{review.quote}&rdquo;
              </p>
              <div className="mt-6 pt-4 border-t border-[#D4A24A]/30">
                <p className="font-heading text-sm font-semibold text-[#14182B]">
                  {review.author}
                </p>
                <p className="text-xs text-[#4A5168]">{review.roleOrTrip}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
