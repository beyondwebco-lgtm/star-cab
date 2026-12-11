import React, { Suspense } from "react";
import { BookingEnquiryForm } from "@/components/sections/BookingEnquiryForm";

export function QuickBookingSection() {
  return (
    <section
      id="quick-booking"
      className="relative z-20 bg-gradient-to-b from-[#FFFFFF] via-[#F5EFE6]/45 to-[#F5EFE6] text-[#252525] pb-16 lg:pb-24 border-b border-[#D9C5AC]/60"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="-mt-10 sm:-mt-14 lg:-mt-16">
          <Suspense
            fallback={
              <div className="rounded-2xl border border-[#D9C5AC] bg-white p-8 text-sm text-[#5F6368] shadow-[0_24px_70px_rgba(20,43,66,0.08)]">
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
