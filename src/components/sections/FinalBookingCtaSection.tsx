import React from "react";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { TrackedAnchor, TrackedLink } from "@/components/analytics/TrackedLink";

export function FinalBookingCtaSection() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hello Star Cab's, I would like to book a vehicle or check availability."
  );

  return (
    <section className="py-16 lg:py-24 bg-[#0D1838] text-[#F8F1E4] border-t border-[#D4A24A]/35">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#D4A24A]/40 bg-[#13224D] p-8 sm:p-12 lg:p-14 text-center text-[#F8F1E4] shadow-[0_24px_60px_rgba(5,10,28,0.4)]">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4A24A]">
            Ready When You Are
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#F8F1E4]">
            Reserve Your Next{" "}
            <span className="italic font-normal text-[#D4A24A]">
              Journey Today.
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#F8F1E4]/80">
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
              className="inline-flex items-center gap-2 rounded-full border border-[#D4A24A]/45 bg-[#0D1838]/60 px-7 py-3.5 text-sm font-semibold text-[#F8F1E4] hover:border-[#D4A24A] hover:bg-[#D4A24A] hover:text-[#0D1838] transition-colors"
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
              className="inline-flex items-center gap-2 rounded-full border border-[#D4A24A]/45 bg-[#0D1838]/60 px-7 py-3.5 text-sm font-semibold text-[#F8F1E4] hover:border-[#D4A24A] hover:bg-[#D4A24A] hover:text-[#0D1838] transition-colors"
            >
              <Phone className="h-4 w-4 text-[#D4A24A]" aria-hidden="true" />
              <span>Call {BUSINESS.primaryPhoneDisplay}</span>
            </TrackedAnchor>
          </div>
        </div>
      </div>
    </section>
  );
}
