import React, { Suspense } from "react";
import { BookingEnquiryForm } from "@/components/sections/BookingEnquiryForm";

export function QuickBookingSection() {
  return (
    <section
      id="quick-booking"
      className="relative z-20 bg-[#10243A] text-white py-12 sm:py-16 lg:py-20 border-b border-slate-200"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div>
          <Suspense
            fallback={
              <div className="rounded-2xl border border-slate-200 border-t-4 border-t-[#C5A059] bg-[#FFFFFF] p-8 text-sm text-[#1E293B] shadow-[0_24px_70px_rgba(16,36,58,0.2)]">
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
