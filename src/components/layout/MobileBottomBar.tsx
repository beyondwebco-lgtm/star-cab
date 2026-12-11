"use client";

import React from "react";
import Link from "next/link";
import { Phone, MessageCircle, CalendarCheck } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { trackEvent } from "@/lib/analytics";

export function MobileBottomBar() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hello Star Cab's, I would like to enquire about booking a vehicle."
  );

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#D4AF37]/40 bg-[#08090B]/95 backdrop-blur-lg pb-[env(safe-area-inset-bottom)] md:hidden shadow-[0_-4px_24px_rgba(0,0,0,0.45)]"
      role="region"
      aria-label="Quick Mobile Booking Actions"
    >
      <div className="grid grid-cols-3 divide-x divide-[#353941]">
        <a
          href={BUSINESS.phoneHref}
          onClick={() =>
            trackEvent("phone_click", {
              button_location: "mobile_bottom_bar",
              contact_method: "phone",
              lead_type: "phone_call_initiated",
            })
          }
          className="flex min-h-[56px] flex-col items-center justify-center gap-1 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors active:bg-[#141619]"
          aria-label="Call Now"
        >
          <Phone className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
          <span>Call Now</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent("whatsapp_click", {
              button_location: "mobile_bottom_bar",
              contact_method: "whatsapp",
              lead_type: "whatsapp_enquiry_initiated",
            })
          }
          className="flex min-h-[56px] flex-col items-center justify-center gap-1 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors active:bg-[#141619]"
          aria-label="WhatsApp Enquiry"
        >
          <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <Link
          href="/#quick-booking"
          onClick={() =>
            trackEvent("book_now_click", {
              button_location: "mobile_bottom_bar",
            })
          }
          className="btn-gold-shine flex min-h-[56px] flex-col items-center justify-center gap-1 py-2 text-xs font-semibold"
          aria-label="Book Now"
        >
          <CalendarCheck className="h-4 w-4" aria-hidden="true" />
          <span>Book Now</span>
        </Link>
      </div>
    </div>
  );
}
