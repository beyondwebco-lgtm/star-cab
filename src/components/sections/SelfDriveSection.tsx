"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, KeyRound, ShieldAlert } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/business";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/RevealText";
import { MagneticButton } from "@/components/ui/MagneticButton";

const BOOKING_STEPS = [
  {
    step: "01",
    title: "Choose your preferred vehicle.",
    detail: "Select a vehicle category suited to your trip and passengers.",
  },
  {
    step: "02",
    title: "Select your travel dates.",
    detail: "Plan your pickup schedule, trip duration, and return date.",
  },
  {
    step: "03",
    title: "Contact Star Cab's.",
    detail: "Reach out directly via phone or our structured WhatsApp enquiry.",
  },
  {
    step: "04",
    title: "Confirm availability and rental requirements.",
    detail:
      "Verify vehicle eligibility, valid driving licence, ID proof, security deposit, and terms.",
  },
  {
    step: "05",
    title: "Begin your journey.",
    detail: "Collect your verified vehicle and enjoy the freedom of the road.",
  },
];

export function SelfDriveSection() {
  const whatsappHref = buildWhatsAppUrl(
    "Hello Star Cab's, I would like to enquire about Self-Drive car availability, eligibility, documentation, and rental requirements."
  );

  return (
    <section className="py-20 lg:py-28 bg-[#F8F1E4] text-[#14182B] border-b border-[#D4A24A]/35 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-center">
          {/* Image & Verification Callout */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative overflow-hidden rounded-2xl border border-[#D4A24A]/45 bg-[#FDF9F1] shadow-[0_18px_40px_rgba(13,24,56,0.08)]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/self-drive.webp"
                    alt="Representative image of a self-drive rental car ready for departure in Alwal, Hyderabad"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <div className="flex items-start gap-3 rounded-xl border border-[#D4A24A]/45 bg-[#F1E4CB]/70 p-4">
                    <ShieldAlert
                      className="h-5 w-5 text-[#85580F] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-xs leading-relaxed text-[#4A5168]">
                      <strong className="font-semibold text-[#14182B]">
                        Important Rental Notice:
                      </strong>{" "}
                      Not every vehicle in the Star Cab&apos;s fleet is offered for
                      self-drive. Please confirm vehicle eligibility, required
                      documentation, deposit terms, and rental conditions
                      directly with Star Cab&apos;s.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Content & 5-Step Process */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Self-Drive Car Rentals"
              title="Your Journey."
              accentWord="Your Rules."
              description="Experience the freedom of travelling at your own pace with Star Cab's self-drive car rental services. Choose a suitable vehicle for your personal trips, weekend getaways or everyday travel."
            />

            <div className="mt-10 space-y-4">
              {BOOKING_STEPS.map((item, idx) => (
                <Reveal
                  key={item.step}
                  delay={idx * 0.06}
                  className="flex items-start gap-4 rounded-xl border border-[#D4A24A]/40 bg-[#FDF9F1] p-4 shadow-xs transition-all hover:border-[#D4A24A] hover:shadow-[0_12px_28px_rgba(212,162,74,0.14)]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4A24A]/50 bg-[#0D1838] font-heading text-xs font-semibold text-[#D4A24A]">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-heading text-sm sm:text-base font-semibold text-[#14182B]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#4A5168]">
                      {item.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.3} className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-shine inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold"
                >
                  <KeyRound className="h-4 w-4" aria-hidden="true" />
                  <span>Enquire for Self-Drive Cars</span>
                </a>
              </MagneticButton>

              <Link
                href="/self-drive"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D1838] hover:text-[#85580F] transition-colors"
              >
                <span>Self-Drive Details &amp; Guidelines</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
