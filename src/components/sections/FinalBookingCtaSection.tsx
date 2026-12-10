import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { TrackedAnchor } from "@/components/analytics/TrackedLink";

export function FinalBookingCtaSection() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hello Star Cab's, I would like to book a vehicle or check availability."
  );

  return (
    <section className="py-16 lg:py-24 bg-[#FFFFFF] text-[#202124] border-t border-[#E5E7EB]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#E5E7EB] bg-[#F7F8FA] p-8 sm:p-12 lg:p-14 text-center shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B69A60]">
            Ready When You Are
          </p>
          <h2 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#202124]">
            Reserve Your Next{" "}
            <span className="font-serif font-normal italic text-[#B69A60]">
              Journey Today.
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#5F6368]">
            From airport transfers and local errands in Alwal &amp; Secunderabad
            to luxury wedding cars and 50-seater group coaches, our team is
            ready to assist.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/#quick-booking"
              className="inline-flex items-center gap-2 rounded-full bg-[#B69A60] px-7 py-3.5 text-sm font-semibold text-[#202124] hover:bg-[#CBB380] transition-colors"
            >
              <span>Quick Booking Form</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <TrackedAnchor
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              eventName="click_whatsapp"
              eventParams={{
                button_location: "final_cta",
                contact_method: "whatsapp",
                lead_type: "whatsapp_enquiry_initiated",
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-7 py-3.5 text-sm font-semibold text-[#202124] hover:border-[#B69A60] transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </TrackedAnchor>

            <TrackedAnchor
              href={BUSINESS.primaryPhoneHref}
              eventName="click_call"
              eventParams={{
                button_location: "final_cta",
                contact_method: "phone",
                lead_type: "phone_call_initiated",
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-7 py-3.5 text-sm font-semibold text-[#202124] hover:border-[#B69A60] transition-colors"
            >
              <Phone className="h-4 w-4 text-[#B69A60]" aria-hidden="true" />
              <span>Call {BUSINESS.primaryPhoneDisplay}</span>
            </TrackedAnchor>
          </div>
        </div>
      </div>
    </section>
  );
}
