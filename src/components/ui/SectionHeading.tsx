"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  accentWord?: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
}

export function SectionHeading({
  eyebrow,
  title,
  accentWord,
  description,
  align = "left",
}: SectionHeadingProps) {
  const prefersReducedMotion = useReducedMotion();

  const alignClass =
    align === "center" ? "text-center mx-auto items-center" : "text-left items-start";

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col max-w-3xl ${alignClass}`}
    >
      {eyebrow && (
        <div className="mb-4 flex items-center gap-3">
          <motion.span
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="h-[2px] w-8 origin-left bg-[#D4AF37]"
            aria-hidden="true"
          />
          <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] sm:tracking-[0.24em] text-[#F5D780]">
            {eyebrow}
          </span>
        </div>
      )}

      <h2 className="font-serif text-3xl min-[380px]:text-4xl font-bold tracking-tight sm:text-5xl lg:text-[56px] leading-[1.1] text-[#F8FAFC]">
        {title}{" "}
        {accentWord && (
          <span className="font-bold text-[#D4AF37]">
            {accentWord}
          </span>
        )}
      </h2>

      {description && (
        <p className="mt-5 text-base sm:text-lg lg:text-xl leading-relaxed font-medium text-[#C1C5CC]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
