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
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col max-w-3xl ${alignClass}`}
    >
      {eyebrow && (
        <div className="mb-3.5 flex items-center gap-3">
          <span className="h-[1px] w-7 bg-[#B69A60]" aria-hidden="true" />
          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] sm:tracking-[0.24em] text-[#B69A60]">
            {eyebrow}
          </span>
        </div>
      )}

      <h2 className="font-heading text-2xl min-[380px]:text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl leading-[1.12] text-[#202124]">
        {title}{" "}
        {accentWord && (
          <span className="font-serif font-normal italic text-[#B69A60]">
            {accentWord}
          </span>
        )}
      </h2>

      {description && (
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#5F6368]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
