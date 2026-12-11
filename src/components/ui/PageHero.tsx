import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  description: string;
  breadcrumbs: Crumb[];
}

export function PageHero({
  eyebrow,
  title,
  accentWord,
  description,
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section className="relative bg-gradient-to-b from-[#08090B] via-[#101216] to-[#141619] text-[#F8FAFC] pt-28 pb-14 lg:pt-36 lg:pb-20 border-b border-[#353941] overflow-hidden">
      <div
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-[130px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-[#C1C5CC]">
            {breadcrumbs.map((crumb, idx) => (
              <li key={crumb.label} className="flex items-center gap-2">
                {idx > 0 && (
                  <ChevronRight className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                )}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="hover:text-[#F5D780] transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#F5D780] font-semibold">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="h-[2px] w-7 bg-[#D4AF37]" aria-hidden="true" />
          <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#F5D780]">
            {eyebrow}
          </span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F8FAFC] max-w-4xl leading-[1.08]">
          {title}{" "}
          {accentWord && (
            <span className="font-serif font-bold text-[#D4AF37]">
              {accentWord}
            </span>
          )}
        </h1>

        <p className="mt-5 max-w-2xl text-base sm:text-lg lg:text-xl font-medium leading-relaxed text-[#C1C5CC]">
          {description}
        </p>
      </div>
    </section>
  );
}
