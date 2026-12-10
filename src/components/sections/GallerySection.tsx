"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import {
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from "@/data/gallery";
import { SectionHeading } from "@/components/ui/SectionHeading";

const CATEGORIES: GalleryCategory[] = [
  "All",
  "Luxury Exteriors",
  "Luxury Interiors",
  "SUVs & Sedans",
  "Group & Coaches",
];

interface GallerySectionProps {
  limit?: number;
}

export function GallerySection({ limit }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const items = GALLERY_ITEMS.filter((item) =>
    activeCategory === "All" ? true : item.category === activeCategory
  ).slice(0, limit ?? GALLERY_ITEMS.length);

  const currentIndex = lightboxItem
    ? items.findIndex((i) => i.id === lightboxItem.id)
    : -1;

  const showNext = () => {
    if (currentIndex === -1 || items.length === 0) return;
    setLightboxItem(items[(currentIndex + 1) % items.length]);
  };

  const showPrev = () => {
    if (currentIndex === -1 || items.length === 0) return;
    setLightboxItem(items[(currentIndex - 1 + items.length) % items.length]);
  };

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return (
    <section className="py-20 lg:py-28 bg-[#FFFFFF] text-[#252525]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Visual Showcase"
          title="Vehicle"
          accentWord="Gallery"
          description="Representative photography highlighting luxury car exteriors, executive cabins, SUVs, sedans, Tempo Travellers, and touring coaches."
        />

        {/* Category Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter gallery by vehicle type"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#C5A059] text-[#252525] font-semibold"
                    : "border border-[#E6DEC8] bg-[#FAF8F3] text-[#5F6368] hover:border-[#C5A059] hover:text-[#252525]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Masonry Columns */}
        <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3 space-y-5">
          {items.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.25) }}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-[#E6DEC8] bg-[#FAF8F3] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
              aria-label={`Open ${item.title} in lightbox`}
            >
              <div
                className={`relative w-full ${
                  item.aspect === "wide" ? "aspect-[16/10]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/25 to-transparent opacity-85 transition-opacity group-hover:opacity-95" />

                <div className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-[#E6DEC8] bg-white/90 text-[#252525] opacity-0 transition-opacity duration-300 group-hover:opacity-100 backdrop-blur-md">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9C7836]">
                    {item.category}
                  </span>
                  <p className="mt-0.5 font-heading text-sm font-semibold text-[#252525]">
                    {item.title}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        <p className="mt-8 text-xs text-[#737780]">
          * Images displayed are representative automotive photography and are
          not represented as specific company-owned license plates. Contact Star
          Cab&apos;s for actual vehicle photographs prior to confirmation.
        </p>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-white/95 p-3 sm:p-4 pb-20 sm:pb-4 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            onClick={() => setLightboxItem(null)}
          >
            <div
              className="relative w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between text-[#252525]">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
                    {lightboxItem.category}
                  </span>
                  <h3 className="font-heading text-lg font-semibold">
                    {lightboxItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  aria-label="Close lightbox"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E6DEC8] bg-[#FAF8F3] text-[#252525] hover:border-[#C5A059]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative aspect-[16/10] max-h-[65svh] sm:max-h-[75svh] w-full overflow-hidden rounded-2xl border border-[#E6DEC8] bg-[#FAF8F3]">
                <Image
                  src={lightboxItem.src}
                  alt={lightboxItem.alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>

              {items.length > 1 && (
                <div className="mt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={showPrev}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium text-white hover:bg-white/20"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    Previous
                  </button>
                  <span className="text-xs text-[#A3A8B2]">
                    {currentIndex + 1} / {items.length}
                  </span>
                  <button
                    type="button"
                    onClick={showNext}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium text-white hover:bg-white/20"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
