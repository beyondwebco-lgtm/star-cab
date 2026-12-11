import React from "react";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { TrackedAnchor, TrackedLink } from "@/components/analytics/TrackedLink";

export function FinalBookingCtaSection() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hello Star Cab's, I would like to book a vehicle or check availability."
  );

  return (
    <section className="py-16 lg:py-24 bg-[#08090B] text-[#F8FAFC] border-t border-[#353941]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#D4AF37]/50 bg-[#141619] p-8 sm:p-12 lg:p-14 text-center text-[#F8FAFC] shadow-[0_24px_60px_rgba(16,36,58,0.4)]">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
            Ready When You Are
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F8FAFC]">
            Reserve Your Next{" "}
            <span className="font-bold text-[#D4AF37]">
              Journey Today.
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg font-medium leading-relaxed text-[#C1C5CC]">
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
              className="btn-gold-shine inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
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
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#08090B] px-7 py-3.5 text-sm font-semibold text-[#F8FAFC] hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#08090B] transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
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
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#08090B] px-7 py-3.5 text-sm font-semibold text-[#F8FAFC] hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#08090B] transition-colors"
            >
              <Phone className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              <span>Call {BUSINESS.primaryPhoneDisplay}</span>
            </TrackedAnchor>
          </div>
        </div>
      </div>
    </section>
  );
}
