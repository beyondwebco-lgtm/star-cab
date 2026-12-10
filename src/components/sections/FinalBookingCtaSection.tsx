import React from "react";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { TrackedAnchor, TrackedLink } from "@/components/analytics/TrackedLink";

export function FinalBookingCtaSection() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hello Star Cab's, I would like to book a vehicle or check availability."
  );

  return (
    <section className="py-16 lg:py-24 bg-[#FFFFFF] text-[#252525] border-t border-[#E6DEC8]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#E6DEC8] bg-[#FAF8F3] p-8 sm:p-12 lg:p-14 text-center shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5A059]">
            Ready When You Are
          </p>
          <h2 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#252525]">
            Reserve Your Next{" "}
            <span className="font-serif font-normal italic text-[#C5A059]">
              Journey Today.
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#5F6368]">
            From airport transfers and local errands in Alwal &amp; Secunderabad
            to luxury wedding cars and 50-seater group coaches, our team is
            ready to assist.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <TrackedLink
              href="/#quick-booking"
              eventName="book_now_click"
              eventParams={{
                button_location: "final_cta",
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#C5A059] px-7 py-3.5 text-sm font-semibold text-[#252525] hover:bg-[#9C7836] hover:text-white transition-colors"
            >
              <span>Quick Booking Form</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </TrackedLink>

            <TrackedAnchor
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              eventName="whatsapp_click"
              eventParams={{
                button_location: "final_cta",
                contact_method: "whatsapp",
                lead_type: "whatsapp_enquiry_initiated",
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[#E6DEC8] bg-white px-7 py-3.5 text-sm font-semibold text-[#252525] hover:border-[#C5A059] transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </TrackedAnchor>

            <TrackedAnchor
              href={BUSINESS.primaryPhoneHref}
              eventName="phone_click"
              eventParams={{
                button_location: "final_cta",
                contact_method: "phone",
                lead_type: "phone_call_initiated",
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[#E6DEC8] bg-white px-7 py-3.5 text-sm font-semibold text-[#252525] hover:border-[#C5A059] transition-colors"
            >
              <Phone className="h-4 w-4 text-[#C5A059]" aria-hidden="true" />
              <span>Call {BUSINESS.primaryPhoneDisplay}</span>
            </TrackedAnchor>
          </div>
        </div>
      </div>
    </section>
  );
}
