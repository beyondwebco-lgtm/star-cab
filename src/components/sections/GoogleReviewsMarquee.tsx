"use client";

import React from "react";
import { ArrowUpRight, Star } from "lucide-react";
import reviewsData from "@/data/reviews.json";
import { BUSINESS } from "@/data/business";
import { SectionHeading } from "@/components/ui/SectionHeading";

export interface GoogleReviewItem {
  id?: string;
  reviewerName: string;
  rating: number;
  text: string;
}

const REVIEWS = reviewsData as GoogleReviewItem[];

function ReviewCard({ review }: { review: GoogleReviewItem }) {
  const starCount = Math.max(1, Math.min(5, Math.round(review.rating || 5)));

  return (
    <article className="w-[300px] sm:w-[360px] shrink-0 snap-start rounded-2xl border border-[#D4A24A]/45 bg-[#FDF9F1] p-6 shadow-[0_14px_34px_rgba(13,24,56,0.07)]">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-1" aria-label={`${starCount} out of 5 stars`}>
          {Array.from({ length: starCount }).map((_, idx) => (
            <Star
              key={idx}
              className="h-4 w-4 fill-[#D4A24A] text-[#D4A24A]"
              aria-hidden="true"
            />
          ))}
        </div>
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#85580F]">
          Posted on Google
        </span>
      </div>

      <p className="text-sm leading-relaxed text-[#4A5168] line-clamp-4">
        &ldquo;{review.text}&rdquo;
      </p>

      <div className="mt-5 pt-3 border-t border-[#D4A24A]/30">
        <p className="font-heading text-sm font-semibold text-[#14182B]">
          {review.reviewerName}
        </p>
      </div>
    </article>
  );
}

export function GoogleReviewsMarquee() {
  if (!Array.isArray(REVIEWS) || REVIEWS.length === 0) {
    return null;
  }

  return (
    <section
      className="py-20 lg:py-28 bg-[#F1E4CB] text-[#14182B] border-b border-[#D4A24A]/35 overflow-hidden"
      aria-label="Google Reviews"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Verified Feedback"
            title="Google"
            accentWord="Reviews"
          />

          <a
            href={BUSINESS.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#0D1838]/35 bg-transparent px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0D1838] hover:bg-[#0D1838] hover:text-[#F8F1E4] transition-colors shrink-0"
          >
            <span>Review on Google</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Swipeable on mobile, slow endless marquee on desktop/tablet */}
      <div className="marquee-container mt-10 overflow-x-auto no-scrollbar sm:overflow-hidden">
        <div className="animate-marquee-slow flex gap-5 px-4 sm:px-0">
          {REVIEWS.map((review, idx) => (
            <ReviewCard key={`a-${review.id || idx}`} review={review} />
          ))}
          {REVIEWS.map((review, idx) => (
            <ReviewCard key={`b-${review.id || idx}`} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
