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

  const isDark = theme === "dark";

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
            className="h-[2px] w-8 origin-left bg-[#C5A059]"
            aria-hidden="true"
          />
          <span
            className={`text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] sm:tracking-[0.26em] ${
              isDark ? "text-[#C5A059]" : "text-[#2563EB]"
            }`}
          >
            {eyebrow}
          </span>
        </div>
      )}

      <h2
        className={`font-serif text-3xl min-[380px]:text-4xl font-medium tracking-tight sm:text-5xl lg:text-[52px] leading-[1.1] ${
          isDark ? "text-[#FFFFFF]" : "text-[#10243A]"
        }`}
      >
        {title}{" "}
        {accentWord && (
          <span
            className={`italic font-normal ${
              isDark ? "text-[#C5A059]" : "text-[#2563EB]"
            }`}
          >
            {accentWord}
          </span>
        )}
      </h2>

      {description && (
        <p
          className={`mt-5 text-base sm:text-lg leading-relaxed font-normal ${
            isDark ? "text-[#F1F5F9]" : "text-[#1E293B]"
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
