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
  theme = "light",
}: SectionHeadingProps) {
  const prefersReducedMotion = useReducedMotion();

  const alignClass =
    align === "center" ? "text-center mx-auto items-center" : "text-left items-start";

  const titleColor = theme === "dark" ? "text-white" : "text-[#0B0D10]";
  const descColor = theme === "dark" ? "text-[#A3A8B2]" : "text-[#737780]";

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col max-w-3xl ${alignClass}`}
    >
      {eyebrow && (
        <div className="mb-4 flex items-center gap-3">
          <span className="h-[1px] w-7 bg-[#C9A86A]" aria-hidden="true" />
          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] sm:tracking-[0.24em] text-[#C9A86A]">
            {eyebrow}
          </span>
        </div>
      )}

      <h2
        className={`font-heading text-2xl min-[380px]:text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl leading-[1.12] ${titleColor}`}
      >
        {title}{" "}
        {accentWord && (
          <span className="font-serif font-normal italic text-[#C9A86A]">
            {accentWord}
          </span>
        )}
      </h2>

      {description && (
        <p className={`mt-5 text-base sm:text-lg leading-relaxed ${descColor}`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
