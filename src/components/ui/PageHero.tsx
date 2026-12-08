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
    <section className="relative bg-[#0B0D10] text-white pt-32 pb-16 lg:pt-36 lg:pb-20 border-b border-white/10 overflow-hidden">
      <div
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#C9A86A]/10 blur-[130px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-[#A3A8B2]">
            {breadcrumbs.map((crumb, idx) => (
              <li key={crumb.label} className="flex items-center gap-2">
                {idx > 0 && (
                  <ChevronRight className="h-3.5 w-3.5 text-white/30" aria-hidden="true" />
                )}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="hover:text-[#C9A86A] transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#C9A86A] font-medium">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="h-[1px] w-7 bg-[#C9A86A]" aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A86A]">
            {eyebrow}
          </span>
        </div>

        <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white max-w-4xl leading-[1.08]">
          {title}{" "}
          {accentWord && (
            <span className="font-serif font-normal italic text-[#C9A86A]">
              {accentWord}
            </span>
          )}
        </h1>

        <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#A3A8B2]">
          {description}
        </p>
      </div>
    </section>
  );
}
