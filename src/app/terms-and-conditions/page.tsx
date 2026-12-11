import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { BUSINESS } from "@/data/business";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { TrackedAnchor } from "@/components/analytics/TrackedLink";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions | Star Cab's",
  description:
    "Rental, booking enquiry, self-drive verification, and general service terms for Star Cab's in Alwal, Hyderabad.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Terms & Conditions", path: "/terms-and-conditions" },
        ])}
      />
      <PageHero
        eyebrow="Rental Guidelines"
        title="Terms &"
        accentWord="Conditions"
        description="Important booking, vehicle availability, pricing, and self-drive verification terms for Star Cab's customers."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions" },
        ]}
      />

      <section className="py-16 lg:py-24 bg-[#08090B] text-[#C1C5CC]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base leading-relaxed text-[#C1C5CC]">
          <div>
            <h2 className="font-heading text-xl font-semibold text-[#F8FAFC] mb-3">
              1. Booking Enquiries &amp; Confirmation
            </h2>
            <p>
              Submitting an enquiry through this website or initiating a
              WhatsApp message does not automatically guarantee a vehicle
              reservation. All bookings are subject to vehicle availability,
              itinerary feasibility, and direct confirmation by {BUSINESS.name}.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-semibold text-[#F8FAFC] mb-3">
              2. Pricing &amp; Tariffs
            </h2>
            <p>
              Rental tariffs vary according to vehicle category, seating
              capacity, trip type (local, outstation, airport transfer, wedding,
              or group tour), duration, and distance. Please contact{" "}
              {BUSINESS.name} directly at {BUSINESS.phoneDisplay} for current
              pricing and applicable charges before confirming your trip.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-semibold text-[#F8FAFC] mb-3">
              3. Self-Drive Rental Requirements
            </h2>
            <p>
              Not every vehicle displayed in our fleet is available for
              self-drive rental. Self-drive vehicle eligibility, valid driving
              licence verification, government-issued identification, refundable
              security deposit requirements, and usage conditions must be
              confirmed directly with {BUSINESS.name} prior to handover.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-semibold text-[#F8FAFC] mb-3">
              4. Luxury &amp; Event Vehicles
            </h2>
            <p>
              Brand-level luxury vehicle listings (BMW, Audi, Mercedes-Benz,
              Bentley) reflect marque categories. Specific model availability,
              seating configuration, and event timing schedules are confirmed at
              the time of booking.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-semibold text-[#F8FAFC] mb-3">
              5. Representative Imagery
            </h2>
            <p>
              Vehicle photographs displayed across the website and gallery are
              representative automotive imagery used to illustrate vehicle
              categories and style. Customers may request actual vehicle
              photographs directly during booking confirmation.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-semibold text-[#F8FAFC] mb-3">
              6. Cancellations &amp; Schedule Changes
            </h2>
            <p>
              Because bookings are confirmed directly with {BUSINESS.name} via
              phone or WhatsApp rather than automated online checkout, any
              cancellation, rescheduling, or itinerary modification must be
              communicated directly to our dispatch team at{" "}
              {BUSINESS.primaryPhoneDisplay} as early as possible. Applicable
              cancellation or waiting terms are confirmed at the time of booking.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-semibold text-[#F8FAFC] mb-3">
              7. Contact &amp; Office Details
            </h2>
            <p>
              {BUSINESS.name} · Founder: {BUSINESS.founder} · {BUSINESS.address} ·
              Phone:{" "}
              <TrackedAnchor
                href={BUSINESS.primaryPhoneHref}
                eventName="phone_click"
                eventParams={{
                  button_location: "terms_and_conditions",
                  contact_method: "phone",
                  lead_type: "phone_call_initiated",
                }}
                className="font-semibold text-[#F8FAFC] underline decoration-[#D4AF37] hover:text-[#D4AF37]"
              >
                {BUSINESS.primaryPhoneDisplay}
              </TrackedAnchor>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
