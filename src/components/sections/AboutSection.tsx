"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Calendar, MapPin } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/RevealText";

interface AboutSectionProps {
  compact?: boolean;
}

export function AboutSection({ compact = false }: AboutSectionProps) {
  return (
    <section className="py-20 lg:py-28 bg-[#FFFFFF] text-[#1E293B] border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-center">
          {/* Left Editorial Narrative */}
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Heritage & Leadership"
              title="Driven by Trust."
              accentWord="Defined by Comfort."
            />

            <Reveal delay={0.1} className="mt-7 space-y-5 text-base sm:text-lg lg:text-xl font-medium leading-relaxed text-[#1E293B]">
              <p>
                Established on{" "}
                <strong className="font-semibold text-[#10243A]">
                  {BUSINESS.establishedDate}
                </strong>{" "}
                by{" "}
                <strong className="font-semibold text-[#10243A]">
                  {BUSINESS.founder}
                </strong>
                , {BUSINESS.name} has been providing professional travel and
                vehicle rental services from {BUSINESS.locationShort}.
              </p>
              <p>
                With over a decade of experience, we offer a diverse range of
                vehicles, including comfortable sedans, spacious SUVs, premium
                luxury cars, self-drive vehicles, tempo travellers, and luxury
                buses.
              </p>
              <p>
                Whether you are planning a family trip, corporate journey,
                wedding, special occasion, or group tour, {BUSINESS.name} helps
                you find the right vehicle for your journey.
              </p>
            </Reveal>

            <Reveal
              delay={0.2}
              className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5 pt-8 border-t border-slate-200"
            >
              <div className="flex items-start gap-3">
                <Calendar
                  className="h-5 w-5 text-[#2563EB] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-heading text-sm font-semibold text-[#10243A]">
                    Est. {BUSINESS.establishedDate}
                  </p>
                  <p className="text-xs text-[#334155] mt-0.5">
                    Verified heritage in Hyderabad
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Award
                  className="h-5 w-5 text-[#2563EB] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-heading text-sm font-semibold text-[#10243A]">
                    {BUSINESS.experienceLabel} Experience
                  </p>
                  <p className="text-xs text-[#334155] mt-0.5">
                    Dedicated travel service
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin
                  className="h-5 w-5 text-[#2563EB] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-heading text-sm font-semibold text-[#10243A]">
                    Alwal &amp; Secunderabad
                  </p>
                  <p className="text-xs text-[#334155] mt-0.5">
                    Serving across Telangana
                  </p>
                </div>
              </div>
            </Reveal>

            {compact && (
              <Reveal delay={0.25} className="mt-8">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#10243A] hover:text-[#2563EB] transition-colors"
                >
                  <span>Read Our Story &amp; Heritage</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </Reveal>
            )}
          </div>

          {/* Right Editorial Dual-Photo Composition */}
          <div className="lg:col-span-6">
            <Reveal delay={0.15}>
              <div className="relative">
                {/* Primary Automotive Cabin / Chauffeur Photo */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-200 bg-[#F1F5F9] shadow-[0_18px_40px_rgba(16,36,58,0.08)]">
                  <Image
                    src="/images/interior-luxury.webp"
                    alt="Executive chauffeur-driven luxury vehicle interior at Star Cab's Hyderabad"
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>

                {/* Founder Portrait & Editorial Quote Card */}
                <div className="mt-5 sm:-mt-12 sm:ml-6 relative z-10 rounded-2xl border border-slate-200 border-l-4 border-l-[#C5A059] bg-[#FFFFFF] p-5 sm:p-6 shadow-[0_18px_45px_rgba(16,36,58,0.1)]">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                    <div className="relative h-24 w-24 sm:h-28 sm:w-24 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-[#F1F5F9]">
                      <Image
                        src="/images/founder.webp"
                        alt={`${BUSINESS.founder}, Founder of ${BUSINESS.name}`}
                        fill
                        sizes="112px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div>
                      <p className="font-serif text-lg sm:text-xl font-semibold italic text-[#10243A] leading-relaxed">
                        &ldquo;Every trip deserves punctuality, clean comfort,
                        and a vehicle suited to the occasion.&rdquo;
                      </p>
                      <p className="mt-2.5 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                        {BUSINESS.founder} — Founder, Est. 2016
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
