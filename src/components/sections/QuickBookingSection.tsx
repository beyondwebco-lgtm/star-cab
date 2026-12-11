import React, { Suspense } from "react";
import { BookingEnquiryForm } from "@/components/sections/BookingEnquiryForm";

export function QuickBookingSection() {
  return (
    <section
      id="quick-booking"
      className="relative z-20 bg-[#F1E4CB] text-[#14182B] pb-16 lg:pb-24 border-b border-[#D4A24A]/35"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="-mt-10 sm:-mt-14 lg:-mt-16">
          <Suspense
            fallback={
              <div className="rounded-2xl border border-[#D4A24A]/40 border-t-4 border-t-[#D4A24A] bg-[#FDF9F1] p-8 text-sm text-[#4A5168] shadow-[0_24px_70px_rgba(13,24,56,0.1)]">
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
