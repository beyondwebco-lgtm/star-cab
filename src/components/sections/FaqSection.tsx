"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { FAQS } from "@/data/faqs";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  return (
    <section className="py-20 lg:py-28 bg-[#F1E4CB] text-[#14182B] border-b border-[#D4A24A]/35">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Frequently Asked Questions"
          title="Clarity Before"
          accentWord="You Travel."
          description="Answers to common questions about booking vehicles, self-drive rentals, luxury cars, and group buses with Star Cab's."
          align="center"
        />

        <div className="mt-12 divide-y divide-[#D4A24A]/30 rounded-2xl border border-[#D4A24A]/45 bg-[#FDF9F1] px-6 sm:px-8 shadow-[0_18px_40px_rgba(13,24,56,0.08)]">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  className="flex w-full items-center justify-between gap-4 text-left py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D3A8A] rounded"
                >
                  <span className="font-heading text-base sm:text-lg font-semibold text-[#14182B]">
                    {faq.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isOpen
                        ? "border-[#0D1838] bg-[#0D1838] text-[#D4A24A]"
                        : "border-[#D4A24A]/45 bg-[#F8F1E4] text-[#0D1838]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${faq.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 pb-1 text-sm sm:text-base leading-relaxed text-[#4A5168]">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
