import React, { Suspense } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BookingEnquiryForm } from "@/components/sections/BookingEnquiryForm";

export function QuickBookingSection() {
  return (
    <section
      id="quick-booking"
      className="py-16 lg:py-24 bg-[#FAF8F3] text-[#252525] border-b border-[#E6DEC8]"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Quick Reservation"
          title="Plan Your"
          accentWord="Journey."
          description="Select your trip type, preferred vehicle, and travel schedule to send a structured WhatsApp enquiry directly to Star Cab's."
          align="center"
        />

        <div className="mt-10">
          <Suspense
            fallback={
              <div className="rounded-2xl border border-[#E6DEC8] bg-white p-8 text-sm text-[#5F6368]">
                Loading booking enquiry form...
              </div>
            }
          >
            <BookingEnquiryForm formLocation="quick_booking" />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
