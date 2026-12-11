import React, { Suspense } from "react";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  Star,
  ArrowRight,
  Clock,
} from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VehicleCard } from "@/components/sections/VehicleCard";
import { BookingEnquiryForm } from "@/components/sections/BookingEnquiryForm";
import { TrackedAnchor } from "@/components/analytics/TrackedLink";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { VEHICLES } from "@/data/fleet";
import { LANDING_PAGES, type LandingPageConfig } from "@/data/landing-pages";

interface LandingPageTemplateProps {
  config: LandingPageConfig;
}

export function LandingPageTemplate({ config }: LandingPageTemplateProps) {
  const vehicles = config.vehicleIds
    .map((id) => VEHICLES.find((v) => v.id === id))
    .filter((v): v is NonNullable<typeof v> => Boolean(v));

  const whatsappUrl = buildWhatsAppUrl(config.whatsappMessage);
  const relatedPages = config.relatedSlugs
    .map((slug) => LANDING_PAGES[slug])
    .filter((p): p is LandingPageConfig => Boolean(p));

  return (
    <>
      <PageHero
        eyebrow={config.eyebrow}
        title={config.heroTitle}
        accentWord={config.heroAccent}
        description={config.heroDescription}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: config.breadcrumbLabel },
        ]}
      />

      {/* Quick Action & Trust Bar */}
      <section className="border-b border-[#353941] bg-[#08090B] py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#C1C5CC]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#F8FAFC]">
              <ShieldCheck className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              Est. 6th August 2016
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              {BUSINESS.experienceLabel} Experience
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              Alwal · Secunderabad · Hyderabad
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <TrackedAnchor
              href={BUSINESS.primaryPhoneHref}
              eventName="phone_click"
              eventParams={{
                button_location: `landing_${config.slug}_topbar`,
                contact_method: "phone",
                lead_type: "phone_call_initiated",
                service_type: config.serviceType,
              }}
              className="btn-gold-shine inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Call {BUSINESS.primaryPhoneDisplay}</span>
            </TrackedAnchor>

            <TrackedAnchor
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              eventName="whatsapp_click"
              eventParams={{
                button_location: `landing_${config.slug}_topbar`,
                contact_method: "whatsapp",
                lead_type: "whatsapp_enquiry_initiated",
                service_type: config.serviceType,
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[#F8FAFC] bg-[#08090B] px-5 py-2.5 text-xs font-semibold text-[#F8FAFC] hover:bg-[#F8FAFC] hover:text-white transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </TrackedAnchor>
          </div>
        </div>
      </section>

      {/* Service Highlights & Coverage */}
      <section className="py-16 lg:py-24 bg-[#141619] text-[#C1C5CC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow={config.serviceType}
                title={config.highlightsTitle}
                description={config.highlightsDescription}
              />

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {config.highlights.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#353941] bg-[#08090B] p-6 shadow-sm"
                  >
                    <CheckCircle2
                      className="h-5 w-5 text-[#D4AF37] mb-3"
                      aria-hidden="true"
                    />
                    <h3 className="font-heading text-lg font-bold text-[#F8FAFC]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base font-medium leading-relaxed text-[#C1C5CC]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-[#353941] bg-[#08090B] p-7 sm:p-8 text-[#C1C5CC] shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                Service Coverage
              </p>
              <h3 className="mt-2 font-heading text-xl font-semibold text-[#F8FAFC]">
                Key Pickup &amp; Route Areas
              </h3>
              <ul className="mt-5 space-y-2.5 text-sm text-[#C1C5CC]">
                {config.coverageAreas.map((area) => (
                  <li key={area} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-6 border-t border-[#353941] space-y-3 text-xs text-[#C1C5CC]">
                <p>
                  <strong className="text-[#F8FAFC]">Office:</strong> {BUSINESS.address}
                </p>
                <p>
                  <strong className="text-[#F8FAFC]">Founder:</strong> {BUSINESS.founder}
                </p>
                <div className="pt-2 flex flex-wrap gap-2.5">
                  <TrackedAnchor
                    href={BUSINESS.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="click_directions"
                    eventParams={{
                      button_location: `landing_${config.slug}_coverage`,
                      contact_method: "directions",
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#353941] bg-[#141619] px-3.5 py-2 text-xs font-medium text-[#F8FAFC] hover:border-[#D4AF37] hover:text-[#D4AF37]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                    <span>Google Maps</span>
                  </TrackedAnchor>
                  <a
                    href={BUSINESS.googleReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#353941] bg-[#141619] px-3.5 py-2 text-xs font-medium text-[#F8FAFC] hover:border-[#D4AF37] hover:text-[#D4AF37]"
                  >
                    <Star className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                    <span>Verified Reviews</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recommended Fleet */}
      <section className="py-16 lg:py-24 bg-[#08090B] text-[#C1C5CC] border-t border-[#353941]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Available Fleet"
              title="Recommended"
              accentWord="Vehicles."
              description="Representative photographs and confirmed seating capacities. Contact us for current availability and pricing."
            />
            <Link
              href="/fleet"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#F8FAFC] hover:text-[#D4AF37] shrink-0"
            >
              <span>View Complete Fleet</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((vehicle, index) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Embedded Booking Enquiry Form */}
      <section
        id="booking"
        className="py-16 lg:py-24 bg-[#F8FAFC] text-[#08090B] border-t border-[#353941]"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
              Direct Enquiry
            </p>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-[#08090B]">
              Request Availability &amp; Tariff
            </h2>
            <p className="mt-3 text-base sm:text-lg font-medium text-[#141619]">
              Submit your journey details to generate a structured WhatsApp
              enquiry directly to {BUSINESS.name}, or call{" "}
              <TrackedAnchor
                href={BUSINESS.primaryPhoneHref}
                eventName="phone_click"
                eventParams={{
                  button_location: `landing_${config.slug}_form_intro`,
                  contact_method: "phone",
                  lead_type: "phone_call_initiated",
                }}
                className="font-semibold text-[#08090B] underline decoration-[#D4AF37]"
              >
                {BUSINESS.primaryPhoneDisplay}
              </TrackedAnchor>
              .
            </p>
          </div>

          <Suspense
            fallback={
              <div className="rounded-2xl border border-[#353941] bg-[#08090B] p-8 text-sm text-[#C1C5CC]">
                Loading booking enquiry form...
              </div>
            }
          >
            <BookingEnquiryForm
              defaultCategory={config.defaultCategory}
              defaultVehicle={config.defaultVehicle}
              defaultTravelType={config.defaultTravelType}
              formLocation={`landing_${config.slug}`}
            />
          </Suspense>
        </div>
      </section>

      {/* Tailored FAQs */}
      <section className="py-16 lg:py-24 bg-[#08090B] text-[#C1C5CC] border-t border-[#353941]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Common Questions"
            title="Frequently Asked"
            accentWord="Questions."
            align="center"
          />

          <div className="mt-10 space-y-4">
            {config.faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-[#353941] bg-[#141619] p-6"
              >
                <h3 className="font-heading text-base sm:text-lg font-bold text-[#F8FAFC]">
                  {faq.question}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base font-medium leading-relaxed text-[#C1C5CC]">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          {relatedPages.length > 0 && (
            <div className="mt-14 pt-10 border-t border-[#353941]">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37] mb-4">
                Related Services
              </p>
              <div className="flex flex-wrap gap-3">
                {relatedPages.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/${rel.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#353941] bg-[#141619] px-4 py-2 text-xs font-medium text-[#F8FAFC] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                  >
                    <span>{rel.breadcrumbLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
