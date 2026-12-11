import React, { Suspense } from "react";
import { BookingEnquiryForm } from "@/components/sections/BookingEnquiryForm";

export function QuickBookingSection() {
  return (
    <section
      id="quick-booking"
      className="relative z-20 bg-[#FAF8F3] text-[#252525] pb-16 lg:pb-24 border-b border-[#E6DEC8]"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="-mt-10 sm:-mt-14 lg:-mt-16">
          <Suspense
            fallback={
              <div className="rounded-2xl border border-[#E6DEC8] bg-white p-8 text-sm text-[#5F6368] shadow-[0_24px_70px_rgba(37,37,37,0.08)]">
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
