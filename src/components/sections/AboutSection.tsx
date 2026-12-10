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
    <section className="py-20 lg:py-28 bg-[#FAFAFA] text-[#0B0D10]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="About Star Cab's"
              title="Driven by Trust."
              accentWord="Defined by Comfort."
            />

            <Reveal delay={0.1} className="mt-7 space-y-5 text-base sm:text-lg leading-relaxed text-[#434852]">
              <p>
                Established on <strong className="font-semibold text-[#0B0D10]">{BUSINESS.establishedDate}</strong> by{" "}
                <strong className="font-semibold text-[#0B0D10]">{BUSINESS.founder}</strong>,{" "}
                {BUSINESS.name} has been providing professional travel and vehicle
                rental services from {BUSINESS.locationShort}.
              </p>
              <p>
                With over a decade of experience, we offer a diverse range of
                vehicles, including comfortable sedans, spacious SUVs, premium
                luxury cars, self-drive vehicles, tempo travellers and luxury buses.
              </p>
              <p>
                Whether you are planning a family trip, corporate journey, wedding,
                special occasion or group tour, {BUSINESS.name} helps you find the
                right vehicle for your journey.
              </p>
            </Reveal>

            <Reveal delay={0.2} className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-[#E5E7EB]">
              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-[#C9A86A] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-heading text-sm font-semibold text-[#0B0D10]">
                    Est. {BUSINESS.establishedDate}
                  </p>
                  <p className="text-xs text-[#737780] mt-0.5">
                    Verified heritage in Hyderabad
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Award className="h-5 w-5 text-[#C9A86A] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-heading text-sm font-semibold text-[#0B0D10]">
                    {BUSINESS.experienceLabel} Experience
                  </p>
                  <p className="text-xs text-[#737780] mt-0.5">
                    Dedicated travel service
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#C9A86A] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-heading text-sm font-semibold text-[#0B0D10]">
                    Alwal &amp; Secunderabad
                  </p>
                  <p className="text-xs text-[#737780] mt-0.5">
                    Serving across Telangana
                  </p>
                </div>
              </div>
            </Reveal>

            {compact && (
              <Reveal delay={0.25} className="mt-8">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0B0D10] hover:text-[#A68649] transition-colors"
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

          {/* Right Founder Portrait Card */}
          <div className="lg:col-span-5">
            <Reveal delay={0.15}>
              <div className="relative overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#0B0D10] p-8 sm:p-10 text-white shadow-xl">
                <div
                  className="absolute top-0 right-0 h-40 w-40 rounded-full bg-[#C9A86A]/10 blur-3xl pointer-events-none"
                  aria-hidden="true"
                />

                {/* Founder Portrait Frame */}
                <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xl border border-[#C9A86A]/35 bg-[#171A20]">
                  <Image
                    src="/images/founder.webp"
                    alt={`${BUSINESS.founder}, Founder of ${BUSINESS.name}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0D10]/95 via-[#0B0D10]/55 to-transparent p-5 pt-14 text-center">
                    <p className="font-serif text-xl italic text-[#C9A86A]">
                      {BUSINESS.founder}
                    </p>
                    <p className="mt-0.5 text-xs uppercase tracking-[0.22em] text-white/80">
                      Founder · {BUSINESS.name}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-white/10">
                  <p className="font-serif text-base italic text-white/90 leading-relaxed">
                    &ldquo;Every trip deserves punctuality, clean comfort, and a
                    vehicle suited to the occasion.&rdquo;
                  </p>
                  <p className="mt-3 text-xs font-medium uppercase tracking-[0.18em] text-[#C9A86A]">
                    {BUSINESS.founder} — Founder, Est. 2016
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
