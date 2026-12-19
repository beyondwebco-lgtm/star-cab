import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Bus,
  Car,
  CheckCircle2,
  Clock,
  Crown,
  MapPin,
  MessageCircle,
  Phone,
  PlaneLanding,
  ShieldCheck,
  Users,
} from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BookingEnquiryForm } from "@/components/sections/BookingEnquiryForm";
import { TrackedAnchor } from "@/components/analytics/TrackedLink";
import {
  buildMetadata,
  getBreadcrumbJsonLd,
  getFaqJsonLd,
  getTaxiServiceJsonLd,
} from "@/lib/seo";

const PAGE_PATH = "/wedding-transportation-hyderabad";
const PAGE_TITLE =
  "Wedding Transportation Hyderabad | Luxury Cars, Vans & Buses";
const PAGE_DESCRIPTION =
  "Hassle-free wedding car, Tempo Traveller & bus rentals across Hyderabad, Western & Eastern Suburbs. Decorated bridal cars, airport guest pickups & on-time fleet.";

export const metadata: Metadata = buildMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PAGE_PATH,
  keywords: [
    "wedding transportation hyderabad",
    "wedding transportation hyderabad city",
    "wedding transportation western suburbs",
    "wedding transportation eastern suburbs",
    "wedding car rental hyderabad",
    "wedding bus rental hyderabad",
  ],
  ogImage: "/images/wedding-luxury.webp",
  absoluteTitle: true,
});

const WEDDING_FLEET_OPTIONS = [
  {
    icon: Crown,
    title: "Bridal & VIP Luxury Cars",
    description:
      "Chauffeur-driven BMW, Audi, Jaguar, Mercedes-Benz, and Bentley saloons & executive SUVs for bridal entries and VIP family arrivals.",
    href: "/fleet/luxury-cars",
    cta: "Explore Luxury Cars",
  },
  {
    icon: Users,
    title: "Family & Baraat Tempo Travellers",
    description:
      "12+1 and 16+1 seater air-conditioned Tempo Travellers with pushback seating for close family groups, baraat movements, and venue transfers.",
    href: "/tempo-traveller-rental-hyderabad",
    cta: "Explore Tempo Travellers",
  },
  {
    icon: Bus,
    title: "Guest Shuttle Mini-Buses & Buses",
    description:
      "21+1 and 27+1 SML Ultra Luxury Buses plus 40 and 50-seater coaches for large guest movements between hotels, railway stations, and marriage halls.",
    href: "/bus-rental-hyderabad",
    cta: "Explore Wedding Buses",
  },
  {
    icon: PlaneLanding,
    title: "Airport & Station Pickups",
    description:
      "Dedicated Rajiv Gandhi International Airport (Shamshabad) and Secunderabad Railway Station pickups for out-of-town relatives and guests.",
    href: "/airport-taxi-hyderabad",
    cta: "Explore Airport Pickups",
  },
];

const HYDERABAD_ZONES = [
  {
    zone: "Central & North Hyderabad",
    subtitle: "Headquartered in Alwal & Bolarum",
    areas: [
      "Alwal",
      "Bolarum",
      "Kompally",
      "Secunderabad",
      "Begumpet",
      "Ameerpet",
      "Banjara Hills",
      "Jubilee Hills",
      "Nampally",
    ],
  },
  {
    zone: "Western Suburbs",
    subtitle: "IT & Convention Hall Corridor",
    areas: [
      "Madhapur",
      "Hitech City",
      "Gachibowli",
      "Kokapet",
      "Nanakramguda",
      "Tellapur",
      "Manikonda",
      "Miyapur",
      "Kukatpally",
      "Bachupally",
    ],
  },
  {
    zone: "Eastern Suburbs",
    subtitle: "Function Halls & Resorts",
    areas: [
      "Uppal",
      "LB Nagar",
      "Nagole",
      "Habsiguda",
      "Tarnaka",
      "Surrounding Function Halls & Resorts",
    ],
  },
];

const COORDINATION_STEPS = [
  {
    step: "01",
    title: "Share Your Wedding Itinerary",
    description:
      "Share your wedding dates, venue locations, pickup points, and approximate guest count with our dispatch team.",
  },
  {
    step: "02",
    title: "Receive a Custom Fleet Plan",
    description:
      "Get a tailored mix of luxury cars, Tempo Travellers, and buses with transparent per-day or per-km pricing confirmed upfront.",
  },
  {
    step: "03",
    title: "Dedicated Dispatch Coordination",
    description:
      "A dedicated coordinator manages timing across venues, with chauffeur and vehicle details shared in advance.",
  },
];

const WEDDING_FAQS = [
  {
    question: "How early should we book wedding transportation in Hyderabad?",
    answer:
      "During peak wedding months, we recommend booking 2 to 4 weeks in advance—especially if you require multiple matching luxury cars, Tempo Travellers, or 40/50-seater buses. For last-minute requests, call +91 98665 96584 to check immediate fleet availability.",
  },
  {
    question: "Do you provide floral decoration for bridal cars?",
    answer:
      "Bridal car floral decoration requirements can be coordinated upon request at the time of booking enquiry, or our chauffeurs can report to your preferred florist prior to the ceremony schedule.",
  },
  {
    question:
      "Can we book multiple vehicles for Shamshabad Airport guest pickups?",
    answer:
      "Yes. You can combine sedans, 6+1 and 7+1 Toyota Innova Crystas, Tempo Travellers, and luxury buses for coordinated RGIA Shamshabad Airport and Secunderabad Railway Station guest pickups.",
  },
  {
    question:
      "Do you cover both Western Suburbs (Gachibowli/Madhapur) and Eastern Suburbs (Uppal/LB Nagar)?",
    answer:
      "Yes. Star Cab's operates from Alwal & Bolarum and serves weddings across Central & North Hyderabad, Western Suburbs (Madhapur, Hitech City, Gachibowli, Kokapet, Tellapur, Miyapur, Kukatpally), and Eastern Suburbs (Uppal, LB Nagar, and nearby resorts).",
  },
];

export default function WeddingTransportationHyderabadPage() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hello Star Cab's, I would like a quote for Wedding Transportation in Hyderabad (luxury cars / Tempo Travellers / guest buses)."
  );

  return (
    <>
      <JsonLd
        data={[
          getTaxiServiceJsonLd({
            name: PAGE_TITLE,
            description: PAGE_DESCRIPTION,
            path: PAGE_PATH,
            serviceType: "Wedding Transportation Hyderabad",
          }),
          getBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Wedding Transportation Hyderabad", path: PAGE_PATH },
          ]),
          getFaqJsonLd(WEDDING_FAQS),
        ]}
      />

      {/* 1. Hero Section (Above the Fold) */}
      <section className="relative bg-gradient-to-b from-[#08090B] via-[#101216] to-[#141619] text-[#F8FAFC] pt-28 pb-16 lg:pt-36 lg:pb-24 border-b border-[#353941] overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#D4AF37]/12 blur-[140px]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-[2px] w-7 bg-[#D4AF37]" aria-hidden="true" />
                <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#F5D780]">
                  Wedding Fleet · Est. 2016
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-[#F8FAFC] leading-[1.08]">
                Reliable Wedding Transportation in{" "}
                <span className="text-[#D4AF37]">
                  Hyderabad for Couples &amp; Guests
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base sm:text-lg lg:text-xl font-medium leading-relaxed text-[#C1C5CC]">
                From decorated bridal luxury cars to coordinated Tempo
                Travellers and buses for guest shuttles—punctual service across
                Hyderabad, Secunderabad, Western &amp; Eastern suburbs.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
                <TrackedAnchor
                  href={BUSINESS.primaryPhoneHref}
                  eventName="phone_click"
                  eventParams={{
                    button_location: "wedding_hero",
                    contact_method: "phone",
                    lead_type: "phone_call_initiated",
                    service_type: "Wedding Transportation",
                  }}
                  className="btn-gold-shine inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-4 text-base font-bold"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  <span>Call {BUSINESS.primaryPhoneDisplay}</span>
                </TrackedAnchor>

                <TrackedAnchor
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="whatsapp_click"
                  eventParams={{
                    button_location: "wedding_hero",
                    contact_method: "whatsapp",
                    lead_type: "whatsapp_enquiry_initiated",
                    service_type: "Wedding Transportation",
                  }}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-[#D4AF37]/60 bg-[#141619] px-7 py-4 text-base font-bold text-[#F8FAFC] hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#08090B] transition-colors"
                >
                  <MessageCircle
                    className="h-5 w-5 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>Get a Wedding Quote on WhatsApp</span>
                </TrackedAnchor>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#353941] bg-[#202328] shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
                <Image
                  src="/images/wedding-luxury.webp"
                  alt="Luxury wedding car exterior outside a celebration venue in Hyderabad"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Wedding Fleet Options (Card Grid) */}
      <section className="py-16 lg:py-24 bg-[#141619] text-[#F8FAFC] border-b border-[#353941]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Wedding Fleet Options"
            title="Every Vehicle for Your"
            accentWord="Celebration."
            description="Combine flagship bridal saloons, family Tempo Travellers, and high-capacity guest buses under one coordinated dispatch."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WEDDING_FLEET_OPTIONS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex flex-col rounded-2xl border border-[#353941] bg-[#202328] p-6 shadow-sm transition-all hover:border-[#D4AF37]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/50 bg-[#141619] text-[#D4AF37] mb-5">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="font-serif text-xl font-bold text-[#F8FAFC]">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-sm sm:text-base font-medium leading-relaxed text-[#C1C5CC] flex-1">
                    {item.description}
                  </p>
                  <Link
                    href={item.href}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#F5D780] hover:text-[#D4AF37] transition-colors"
                  >
                    <span>{item.cta}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Service Coverage by Hyderabad Zone */}
      <section className="py-16 lg:py-24 bg-[#08090B] text-[#F8FAFC] border-b border-[#353941]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Citywide Coverage"
            title="Serving Every Wedding"
            accentWord="Zone in Hyderabad."
            description="Seamless pickups and venue-to-hotel shuttles across North, Central, Western, and Eastern Hyderabad."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {HYDERABAD_ZONES.map((group) => (
              <div
                key={group.zone}
                className="rounded-2xl border border-[#353941] bg-[#141619] p-7"
              >
                <div className="flex items-center gap-2.5 text-[#D4AF37] mb-2">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-[0.18em]">
                    {group.subtitle}
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#F8FAFC]">
                  {group.zone}
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.areas.map((area) => (
                    <li
                      key={area}
                      className="rounded-full border border-[#353941] bg-[#202328] px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#C1C5CC]"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How Our Wedding Transport Coordination Works */}
      <section className="py-16 lg:py-24 bg-[#141619] text-[#F8FAFC] border-b border-[#353941]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Simple 3-Step Process"
            title="How Our Wedding"
            accentWord="Coordination Works."
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {COORDINATION_STEPS.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-[#353941] bg-[#202328] p-7"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#08090B] font-heading text-sm font-bold text-[#D4AF37] mb-5">
                  {step.step}
                </span>
                <h3 className="font-serif text-xl font-bold text-[#F8FAFC]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base font-medium leading-relaxed text-[#C1C5CC]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded Wedding Booking Form */}
      <section
        id="booking"
        className="py-16 lg:py-24 bg-[#08090B] text-[#F8FAFC] border-b border-[#353941]"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
              Request Wedding Fleet Quote
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#F8FAFC]">
              Plan Your Wedding Transport
            </h2>
            <p className="mt-3 text-base sm:text-lg font-medium text-[#C1C5CC]">
              Submit your wedding dates and fleet needs below, or call{" "}
              <TrackedAnchor
                href={BUSINESS.primaryPhoneHref}
                eventName="phone_click"
                eventParams={{
                  button_location: "wedding_form_intro",
                  contact_method: "phone",
                  lead_type: "phone_call_initiated",
                  service_type: "Wedding Transportation",
                }}
                className="font-bold text-[#F5D780] underline decoration-[#D4AF37]"
              >
                {BUSINESS.primaryPhoneDisplay}
              </TrackedAnchor>
              .
            </p>
          </div>

          <Suspense
            fallback={
              <div className="rounded-2xl border border-[#353941] bg-[#141619] p-8 text-sm text-[#C1C5CC]">
                Loading booking enquiry form...
              </div>
            }
          >
            <BookingEnquiryForm
              defaultCategory="Luxury Cars"
              defaultTravelType="Round Trip"
              formLocation="landing_wedding_transportation"
            />
          </Suspense>
        </div>
      </section>

      {/* 5. FAQ Section */}
      <section className="py-16 lg:py-24 bg-[#141619] text-[#F8FAFC] border-b border-[#353941]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Common Questions"
            title="Wedding Transport"
            accentWord="FAQs."
            align="center"
          />

          <div className="mt-10 space-y-4">
            {WEDDING_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-[#353941] bg-[#202328] p-6"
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
        </div>
      </section>

      {/* 6. Bottom Conversion Banner */}
      <section className="py-16 lg:py-20 bg-[#08090B] text-[#F8FAFC]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#D4AF37]/45 bg-[#141619] p-8 sm:p-12 text-center shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
            <div className="inline-flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm font-bold text-[#F5D780] mb-4">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                Est. 2016
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                24/7 Dispatch
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                Alwal &amp; Bolarum Fleet
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#F8FAFC]">
              Trusted Local Fleet Based in Alwal &amp; Bolarum,{" "}
              <span className="text-[#D4AF37]">
                Serving All of Hyderabad 24/7.
              </span>
            </h2>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <TrackedAnchor
                href={BUSINESS.primaryPhoneHref}
                eventName="phone_click"
                eventParams={{
                  button_location: "wedding_bottom_cta",
                  contact_method: "phone",
                  lead_type: "phone_call_initiated",
                  service_type: "Wedding Transportation",
                }}
                className="btn-gold-shine inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-bold"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {BUSINESS.primaryPhoneDisplay}</span>
              </TrackedAnchor>

              <TrackedAnchor
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                eventName="whatsapp_click"
                eventParams={{
                  button_location: "wedding_bottom_cta",
                  contact_method: "whatsapp",
                  lead_type: "whatsapp_enquiry_initiated",
                  service_type: "Wedding Transportation",
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#202328] px-7 py-3.5 text-base font-bold text-[#F8FAFC] hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#08090B] transition-colors"
              >
                <MessageCircle
                  className="h-4 w-4 text-emerald-400"
                  aria-hidden="true"
                />
                <span>Get a Wedding Quote on WhatsApp</span>
              </TrackedAnchor>

              <Link
                href="/fleet/luxury-cars"
                className="inline-flex items-center gap-2 rounded-full border border-[#353941] bg-[#202328] px-6 py-3.5 text-sm font-bold text-[#C1C5CC] hover:border-[#D4AF37] hover:text-[#F8FAFC] transition-colors"
              >
                <Car className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                <span>View Luxury Fleet</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
