"use client";

import React from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface SampleReview {
  id: string;
  name: string;
  initials: string;
  rating: number;
  text: string;
}

/**
 * Development placeholder reviews only.
 * Replace with genuine customer reviews before publishing.
 */
const SAMPLE_REVIEWS: SampleReview[] = [
  {
    id: "sample-1",
    name: "Rajesh Kumar — Sample review",
    initials: "RK",
    rating: 5,
    text: "Booked an Innova Crysta for a family trip. The vehicle was clean and comfortable, and the journey was smooth throughout.",
  },
  {
    id: "sample-2",
    name: "Sai Kiran Reddy — Sample review",
    initials: "SR",
    rating: 5,
    text: "Excellent airport pickup and drop service. The driver arrived on time and was very professional throughout the journey.",
  },
  {
    id: "sample-3",
    name: "Priyanka Sharma — Sample review",
    initials: "PS",
    rating: 5,
    text: "Booked a luxury car for our wedding. The vehicle looked fantastic, and the coordination was very professional.",
  },
  {
    id: "sample-4",
    name: "Venkatesh Rao — Sample review",
    initials: "VR",
    rating: 5,
    text: "We booked a Tempo Traveller for our family tour. Spacious seating, comfortable travel and a pleasant experience.",
  },
  {
    id: "sample-5",
    name: "Anjali Reddy — Sample review",
    initials: "AR",
    rating: 5,
    text: "Good service and easy booking through WhatsApp. A convenient option for local and outstation travel.",
  },
];

function SampleReviewCard({ review }: { review: SampleReview }) {
  return (
    <article
      tabIndex={0}
      className="flex flex-col justify-between w-[84vw] max-w-[320px] sm:w-[340px] sm:max-w-none lg:w-[380px] min-h-[220px] shrink-0 snap-start rounded-2xl border border-[#D4A24A]/45 bg-[#FDF9F1] p-6 shadow-[0_16px_38px_rgba(13,24,56,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D4A24A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D3A8A]"
    >
      <div>
        <div
          className="flex items-center gap-1 mb-4"
          aria-label={`${review.rating} out of 5 stars`}
        >
          {Array.from({ length: review.rating }).map((_, idx) => (
            <Star
              key={idx}
              className="h-4 w-4 fill-[#D4A24A] text-[#D4A24A]"
              aria-hidden="true"
            />
          ))}
        </div>

        <p className="text-sm sm:text-[15px] leading-relaxed text-[#4A5168]">
          &ldquo;{review.text}&rdquo;
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-[#D4A24A]/30 flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4A24A]/50 bg-[#0D1838] font-heading text-xs font-semibold text-[#D4A24A]">
          {review.initials}
        </span>
        <p className="font-heading text-sm font-semibold text-[#14182B]">
          {review.name}
        </p>
      </div>
    </article>
  );
}

export function CustomerReviewsMarquee() {
  return (
    <section
      className="py-20 lg:py-28 bg-[#F8F1E4] text-[#14182B] border-b border-[#D4A24A]/35 overflow-hidden"
      aria-label="Customer Testimonials"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="CUSTOMER TESTIMONIALS"
            title="Trusted by Travellers."
            accentWord="Driven by Your Satisfaction."
            description="Discover what our customers have to say about their journeys with Star Cab's."
          />

          <a
            href={BUSINESS.mapsQueryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold-shine inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-semibold shrink-0"
          >
            <span>View Google Reviews</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Continuous Right-to-Left Marquee */}
      <div className="marquee-container mt-12 overflow-x-auto no-scrollbar sm:overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
        <div className="animate-marquee-slow flex gap-6 px-4 sm:px-0">
          {SAMPLE_REVIEWS.map((review) => (
            <SampleReviewCard key={`track1-${review.id}`} review={review} />
          ))}
          {SAMPLE_REVIEWS.map((review) => (
            <SampleReviewCard key={`track2-${review.id}`} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
