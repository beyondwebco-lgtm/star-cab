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
    <section className="relative bg-gradient-to-b from-[#FFFFFF] via-[#F8FAFC] to-[#F1F5F9] text-[#1E293B] pt-28 pb-14 lg:pt-36 lg:pb-20 border-b border-slate-200 overflow-hidden">
      <div
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#2563EB]/10 blur-[130px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-[#334155]">
            {breadcrumbs.map((crumb, idx) => (
              <li key={crumb.label} className="flex items-center gap-2">
                {idx > 0 && (
                  <ChevronRight className="h-3.5 w-3.5 text-[#10243A]" aria-hidden="true" />
                )}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="hover:text-[#2563EB] transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#10243A] font-semibold">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="h-[2px] w-7 bg-[#C5A059]" aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#2563EB]">
            {eyebrow}
          </span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#10243A] max-w-4xl leading-[1.08]">
          {title}{" "}
          {accentWord && (
            <span className="font-serif font-normal italic text-[#2563EB]">
              {accentWord}
            </span>
          )}
        </h1>

        <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#1E293B]">
          {description}
        </p>
      </div>
    </section>
  );
}
