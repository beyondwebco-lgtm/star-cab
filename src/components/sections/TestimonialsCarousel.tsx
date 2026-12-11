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
    <section className="py-20 lg:py-28 bg-[#E5EBF2] text-[#252525] border-t border-[#D9C5AC]/50">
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
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E6DEC8] bg-white text-[#252525] hover:border-[#252525]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard("next")}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E6DEC8] bg-white text-[#252525] hover:border-[#252525]"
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
              className="min-w-[85%] sm:min-w-[46%] lg:min-w-[31%] snap-start rounded-2xl border border-[#E6DEC8] bg-white p-7 shadow-sm"
            >
              <Quote className="h-6 w-6 text-[#C5A059] mb-4" aria-hidden="true" />
              <p className="text-sm sm:text-base leading-relaxed text-[#434852]">
                &ldquo;{review.quote}&rdquo;
              </p>
              <div className="mt-6 pt-4 border-t border-[#F1F2F4]">
                <p className="font-heading text-sm font-semibold text-[#252525]">
                  {review.author}
                </p>
                <p className="text-xs text-[#737780]">{review.roleOrTrip}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
