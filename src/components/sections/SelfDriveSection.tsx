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
    <section className="py-20 lg:py-28 bg-[#171A20] text-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-center">
          {/* Image & Verification Callout */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B0D10]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/self-drive.webp"
                    alt="Representative image of a self-drive rental car ready for departure in Alwal, Hyderabad"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-transparent to-transparent opacity-80" />
                </div>
                <div className="p-6 sm:p-8">
                  <div className="flex items-start gap-3 rounded-xl border border-[#C9A86A]/35 bg-[#C9A86A]/10 p-4">
                    <ShieldAlert
                      className="h-5 w-5 text-[#C9A86A] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-xs leading-relaxed text-white/85">
                      <strong className="font-semibold text-[#C9A86A]">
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
              theme="dark"
            />

            <div className="mt-10 space-y-4">
              {BOOKING_STEPS.map((item, idx) => (
                <Reveal
                  key={item.step}
                  delay={idx * 0.06}
                  className="flex items-start gap-4 rounded-xl border border-white/10 bg-[#0B0D10]/70 p-4 transition-colors hover:border-[#C9A86A]/45"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C9A86A]/50 bg-[#C9A86A]/10 font-heading text-xs font-semibold text-[#C9A86A]">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-heading text-sm sm:text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#A3A8B2]">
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
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#C9A86A] px-7 py-3.5 text-sm font-semibold text-[#0B0D10] transition-colors hover:bg-[#DEC28B]"
                >
                  <KeyRound className="h-4 w-4" aria-hidden="true" />
                  <span>Enquire for Self-Drive Cars</span>
                </a>
              </MagneticButton>

              <Link
                href="/self-drive"
                className="inline-flex items-center gap-2 text-sm font-medium text-white/85 hover:text-[#C9A86A] transition-colors"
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
