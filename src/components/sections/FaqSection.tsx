"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { FAQS } from "@/data/faqs";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  return (
    <section className="py-20 lg:py-28 bg-[#141619] text-[#C1C5CC] border-b border-[#353941]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Frequently Asked Questions"
          title="Clarity Before"
          accentWord="You Travel."
          description="Answers to common questions about booking vehicles, self-drive rentals, luxury cars, and group buses with Star Cab's."
          align="center"
        />

        <div className="mt-12 divide-y divide-[#353941] rounded-2xl border border-[#353941] bg-[#202328] px-6 sm:px-8 shadow-[0_18px_40px_rgba(16,36,58,0.06)]">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  className="flex w-full items-center justify-between gap-4 text-left py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
                >
                  <span className="font-heading text-base sm:text-lg font-bold text-[#F8FAFC]">
                    {faq.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isOpen
                        ? "border-[#F8FAFC] bg-[#F8FAFC] text-[#D4AF37]"
                        : "border-[#353941] bg-[#141619] text-[#F8FAFC]"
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
                      <p className="pt-3 pb-1 text-base leading-relaxed font-medium text-[#C1C5CC]">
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
