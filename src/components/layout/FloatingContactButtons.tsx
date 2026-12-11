"use client";

import React from "react";
import { Phone } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { trackEvent } from "@/lib/analytics";

const FLOATING_WHATSAPP_MESSAGE =
  "Hello Star Cab's, I would like to enquire about your car rental services.";

function WhatsAppLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .11 5.36.11 11.95c0 2.11.55 4.17 1.6 5.98L0 24l6.23-1.63a11.9 11.9 0 0 0 5.83 1.49h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.5-8.43Zm-8.46 18.36h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.7.97.99-3.61-.24-.37a9.89 9.89 0 0 1-1.52-5.26c0-5.47 4.45-9.92 9.93-9.92 2.65 0 5.14 1.03 7.01 2.91a9.85 9.85 0 0 1 2.9 7.01c0 5.47-4.45 9.92-9.95 9.92Zm5.44-7.43c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.22 5.11 4.51.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

export function FloatingContactButtons() {
  const whatsappUrl = buildWhatsAppUrl(FLOATING_WHATSAPP_MESSAGE);

  return (
    <div
      className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-40 flex flex-col items-end gap-3"
      role="region"
      aria-label="Quick Contact Actions"
    >
      {/* Call Button (Above WhatsApp) */}
      <a
        href="tel:+919866596584"
        onClick={() =>
          trackEvent("phone_click", {
            button_location: "floating_contact",
            contact_method: "phone",
            lead_type: "phone_call_initiated",
          })
        }
        aria-label={`Call ${BUSINESS.name} at ${BUSINESS.primaryPhoneDisplay}`}
        title={`Call ${BUSINESS.primaryPhoneDisplay}`}
        className="group relative flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#D4AF37] to-[#F5D780] text-[#08090B] shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090B]"
      >
        <span className="pointer-events-none absolute right-full mr-3 hidden sm:inline-flex whitespace-nowrap rounded-full border border-[#353941] bg-[#141619] px-3 py-1.5 text-xs font-semibold text-[#F8FAFC] opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
          Call {BUSINESS.primaryPhoneDisplay}
        </span>
        <Phone className="h-5 w-5 text-[#08090B]" aria-hidden="true" />
      </a>

      {/* WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          trackEvent("whatsapp_click", {
            button_location: "floating_contact",
            contact_method: "whatsapp",
            lead_type: "whatsapp_enquiry_initiated",
          })
        }
        aria-label={`Chat with ${BUSINESS.name} on WhatsApp`}
        title="Enquire on WhatsApp"
        className="group relative flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(13,24,56,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#1EBE5D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
      >
        <span className="pointer-events-none absolute right-full mr-3 hidden sm:inline-flex whitespace-nowrap rounded-full border border-[#353941] bg-[#141619] px-3 py-1.5 text-xs font-semibold text-[#F8FAFC] opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
          WhatsApp Enquiry
        </span>
        <WhatsAppLogo className="h-5 w-5 text-white" />
      </a>
    </div>
  );
}
