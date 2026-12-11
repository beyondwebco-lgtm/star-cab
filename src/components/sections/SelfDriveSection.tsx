"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, KeyRound, ShieldAlert } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/business";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/RevealText";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { trackEvent } from "@/lib/analytics";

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
    <section className="py-20 lg:py-28 bg-[#08090B] text-[#C1C5CC] border-b border-[#353941] overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-center">
          {/* Image & Verification Callout */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative overflow-hidden rounded-2xl border border-[#353941] bg-[#08090B] shadow-[0_18px_40px_rgba(16,36,58,0.08)]">
                <div className="relative aspect-[4/3] w-full bg-[#141619]">
                  <Image
                    src="/images/self-drive.webp"
                    alt="Representative image of a self-drive rental car ready for departure in Alwal, Hyderabad"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <div className="flex items-start gap-3 rounded-xl border border-[#353941] bg-[#141619] p-4">
                    <ShieldAlert
                      className="h-5 w-5 text-[#D4AF37] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-xs leading-relaxed text-[#C1C5CC]">
                      <strong className="font-semibold text-[#F8FAFC]">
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
                  className="flex items-start gap-4 rounded-xl border border-[#353941] bg-[#141619] p-4 shadow-xs transition-all hover:border-[#D4AF37]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F8FAFC] bg-[#F8FAFC] font-heading text-xs font-semibold text-[#08090B]">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-heading text-sm sm:text-base font-semibold text-[#F8FAFC]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#C1C5CC]">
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
                  onClick={() =>
                    trackEvent("whatsapp_click", {
                      button_location: "self_drive_section",
                      contact_method: "whatsapp",
                      lead_type: "whatsapp_enquiry_initiated",
                      vehicle_category: "Self-Drive Cars",
                    })
                  }
                  className="btn-gold-shine inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold"
                >
                  <KeyRound className="h-4 w-4" aria-hidden="true" />
                  <span>Enquire for Self-Drive Cars</span>
                </a>
              </MagneticButton>

              <Link
                href="/self-drive"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#F8FAFC] hover:text-[#D4AF37] transition-colors"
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
