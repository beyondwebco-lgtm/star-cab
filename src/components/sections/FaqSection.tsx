"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { FAQS } from "@/data/faqs";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  return (
    <section className="py-20 lg:py-28 bg-[#F1F5F9] text-[#1E293B] border-b border-slate-200">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Frequently Asked Questions"
          title="Clarity Before"
          accentWord="You Travel."
          description="Answers to common questions about booking vehicles, self-drive rentals, luxury cars, and group buses with Star Cab's."
          align="center"
        />

        <div className="mt-12 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-[#FFFFFF] px-6 sm:px-8 shadow-[0_18px_40px_rgba(16,36,58,0.06)]">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  className="flex w-full items-center justify-between gap-4 text-left py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded"
                >
                  <span className="font-heading text-base sm:text-lg font-semibold text-[#10243A]">
                    {faq.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isOpen
                        ? "border-[#10243A] bg-[#10243A] text-[#C5A059]"
                        : "border-slate-300 bg-[#F1F5F9] text-[#10243A]"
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
                      <p className="pt-3 pb-1 text-sm sm:text-base leading-relaxed text-[#334155]">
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
