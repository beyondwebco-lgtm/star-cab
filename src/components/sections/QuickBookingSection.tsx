import React, { Suspense } from "react";
import { BookingEnquiryForm } from "@/components/sections/BookingEnquiryForm";

export function QuickBookingSection() {
  return (
    <section
      id="quick-booking"
      className="relative z-20 bg-[#141619] text-[#F8FAFC] py-12 sm:py-16 lg:py-20 border-b border-[#353941]"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div>
          <Suspense
            fallback={
              <div className="rounded-2xl border border-[#353941] border-t-4 border-t-[#D4AF37] bg-[#141619] p-8 text-sm text-[#C1C5CC] shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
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
