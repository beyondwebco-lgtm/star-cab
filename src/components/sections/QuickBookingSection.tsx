import React, { Suspense } from "react";
import { BookingEnquiryForm } from "@/components/sections/BookingEnquiryForm";

export function QuickBookingSection() {
  return (
    <section
      id="quick-booking"
      className="relative z-20 bg-[#142B42] text-white py-12 sm:py-16 lg:py-20 border-b border-[#C5A059]/35"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div>
          <Suspense
            fallback={
              <div className="rounded-2xl border border-[#C5A059]/40 border-t-4 border-t-[#C5A059] bg-white p-8 text-sm text-[#252525] shadow-[0_24px_70px_rgba(13,24,56,0.2)]">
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
