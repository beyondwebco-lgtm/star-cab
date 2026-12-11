import React, { Suspense } from "react";
import { Phone, MessageCircle, MapPin, Navigation, User, Star } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BookingEnquiryForm } from "@/components/sections/BookingEnquiryForm";
import { TrackedAnchor } from "@/components/analytics/TrackedLink";

export function ContactSection() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hello Star Cab's, I would like to enquire about booking a vehicle."
  );

  return (
    <section
      id="booking"
      className="py-20 lg:py-28 bg-gradient-to-b from-[#E5EBF2]/55 via-[#F2F5F9] to-[#E5EBF2]/70 text-[#252525] border-t border-[#D9C5AC]/60"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Enquiries & Reservations"
          title="Let's Get Your"
          accentWord="Journey Started."
          description="Reach out by phone, WhatsApp, or complete the booking enquiry form below. Our team in Alwal, Secunderabad will confirm vehicle availability and pricing."
        />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left: Business Info, Action Buttons & Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#E6DEC8] bg-white p-7 sm:p-8 text-[#252525] shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5A059]">
                Head Office · Established 2016
              </p>
              <h3 className="mt-2 font-heading text-2xl font-semibold text-[#252525]">
                {BUSINESS.name}
              </h3>

              <div className="mt-6 space-y-4 text-sm text-[#5F6368]">
                <div className="flex items-start gap-3">
                  <User
                    className="h-4 w-4 text-[#C5A059] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-[#737780]">
                      Founder
                    </span>
                    <span className="text-[#252525] font-medium">
                      {BUSINESS.founder}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="h-4 w-4 text-[#C5A059] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-[#737780]">
                      Office Address
                    </span>
                    <span className="text-[#252525] leading-relaxed">
                      {BUSINESS.address}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="h-4 w-4 text-[#C5A059] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-[#737780]">
                      Call Us
                    </span>
                    <div className="space-y-1">
                      <TrackedAnchor
                        href={BUSINESS.primaryPhoneHref}
                        eventName="phone_click"
                        eventParams={{
                          button_location: "contact_card_primary",
                          contact_method: "phone",
                          lead_type: "phone_call_initiated",
                        }}
                        className="block text-base font-semibold text-[#C5A059] hover:text-[#9C7836]"
                      >
                        {BUSINESS.primaryPhoneDisplay}
                      </TrackedAnchor>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle
                    className="h-4 w-4 text-emerald-600 shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-[#737780]">
                      WhatsApp Enquiries
                    </span>
                    <TrackedAnchor
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      eventName="whatsapp_click"
                      eventParams={{
                        button_location: "contact_card_link",
                        contact_method: "whatsapp",
                        lead_type: "whatsapp_enquiry_initiated",
                      }}
                      className="text-base font-semibold text-[#252525] hover:text-[#C5A059]"
                    >
                      {BUSINESS.whatsappDisplay}
                    </TrackedAnchor>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <TrackedAnchor
                  href={BUSINESS.primaryPhoneHref}
                  eventName="phone_click"
                  eventParams={{
                    button_location: "contact_card_button",
                    contact_method: "phone",
                    lead_type: "phone_call_initiated",
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C5A059] px-4 py-3 text-xs font-semibold text-[#252525] hover:bg-[#9C7836] hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Click to Call</span>
                </TrackedAnchor>

                <TrackedAnchor
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="whatsapp_click"
                  eventParams={{
                    button_location: "contact_card_button",
                    contact_method: "whatsapp",
                    lead_type: "whatsapp_enquiry_initiated",
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E6DEC8] bg-[#FAF8F3] px-4 py-3 text-xs font-semibold text-[#252525] hover:border-[#C5A059] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </TrackedAnchor>

                <TrackedAnchor
                  href={BUSINESS.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="click_directions"
                  eventParams={{
                    button_location: "contact_card_button",
                    contact_method: "directions",
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E6DEC8] bg-[#FAF8F3] px-4 py-3 text-xs font-semibold text-[#252525] hover:border-[#C5A059] transition-colors"
                >
                  <Navigation className="h-4 w-4 text-[#C5A059]" aria-hidden="true" />
                  <span>Get Directions</span>
                </TrackedAnchor>

                <a
                  href={BUSINESS.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E6DEC8] bg-[#FAF8F3] px-4 py-3 text-xs font-semibold text-[#252525] hover:border-[#C5A059] transition-colors"
                >
                  <Star className="h-4 w-4 text-[#C5A059]" aria-hidden="true" />
                  <span>Review on Google</span>
                </a>
              </div>
            </div>

            {/* Google Maps Integration */}
            <div className="overflow-hidden rounded-2xl border border-[#E6DEC8] bg-white shadow-sm">
              <iframe
                title="Star Cab's Office Location — Plot No. 25, Banjara Village Colony, Risalabazar, Secunderabad"
                src={BUSINESS.mapsEmbedUrl}
                width="100%"
                height="280"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-[240px] sm:h-[280px] lg:h-[320px] border-0"
              />
            </div>
          </div>

          {/* Right: Booking Enquiry Form */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-2xl border border-[#E6DEC8] bg-white p-8 text-sm text-[#737780]">
                  Loading booking enquiry form...
                </div>
              }
            >
              <BookingEnquiryForm />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
