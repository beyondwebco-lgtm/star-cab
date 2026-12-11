import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, MapPin, MessageCircle, ArrowUpRight } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import {
  TrackedAnchor,
  ConsentPreferencesButton,
} from "@/components/analytics/TrackedLink";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappHref = buildWhatsAppUrl(
    "Hello Star Cab's, I would like to enquire about a vehicle rental."
  );

  return (
    <footer className="bg-gradient-to-b from-[#142B42] to-[#0F2235] text-white border-t-2 border-[#C5A059]/60 pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Business Information */}
          <div>
            <div className="flex flex-wrap items-center gap-3.5 mb-5">
              <div className="relative h-14 w-[92px] overflow-hidden rounded-xl border border-[#C5A059]/50 bg-white shadow-xs">
                <Image
                  src="/images/logo.webp"
                  alt="Star Cab's — Anywhere... Anytime..."
                  fill
                  sizes="112px"
                  className="object-cover object-[50%_47%]"
                />
              </div>
              <div>
                <p className="font-serif text-lg font-medium text-white">
                  {BUSINESS.name}
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
                  Since 2016
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#E5EBF2]/80 mb-4">
              Professional car rentals, luxury chauffeur-driven travel, self-drive
              cars, and 5-to-50-seater group transportation serving Alwal,
              Secunderabad, and Hyderabad for {BUSINESS.experienceLabel}.
            </p>
            <div className="space-y-1 text-xs text-[#E5EBF2]/75">
              <p>
                <span className="text-white font-medium">Founder:</span>{" "}
                {BUSINESS.founder}
              </p>
              <p>
                <span className="text-white font-medium">Established:</span>{" "}
                {BUSINESS.establishedDate}
              </p>
              <p>
                <span className="text-white font-medium">Fleet Capacity:</span>{" "}
                {BUSINESS.fleetCapacity}
              </p>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.16em] text-[#C5A059] mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm text-[#E5EBF2]/80">
              <li>
                <Link href="/" className="hover:text-[#C5A059] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#C5A059] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/fleet" className="hover:text-[#C5A059] transition-colors">
                  Our Complete Fleet
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#C5A059] transition-colors">
                  Travel Services
                </Link>
              </li>
              <li>
                <Link href="/self-drive" className="hover:text-[#C5A059] transition-colors">
                  Self-Drive Cars
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#C5A059] transition-colors">
                  Vehicle Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#C5A059] transition-colors">
                  Contact &amp; Booking
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Vehicle Categories */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.16em] text-[#C5A059] mb-5">
              Vehicle Categories
            </h3>
            <ul className="space-y-3 text-sm text-[#E5EBF2]/80">
              <li>
                <Link
                  href="/fleet/sedans"
                  className="hover:text-[#C5A059] transition-colors"
                >
                  Sedan Cars
                </Link>
              </li>
              <li>
                <Link
                  href="/fleet/suvs"
                  className="hover:text-[#C5A059] transition-colors"
                >
                  SUVs &amp; MPVs
                </Link>
              </li>
              <li>
                <Link
                  href="/fleet/luxury-cars"
                  className="hover:text-[#C5A059] transition-colors"
                >
                  Premium Luxury Cars
                </Link>
              </li>
              <li>
                <Link
                  href="/fleet/tempo-travellers"
                  className="hover:text-[#C5A059] transition-colors"
                >
                  Tempo Travellers (12+1 / 16+1)
                </Link>
              </li>
              <li>
                <Link
                  href="/fleet/buses"
                  className="hover:text-[#C5A059] transition-colors"
                >
                  Luxury Buses (21+1 to 50 Seater)
                </Link>
              </li>
              <li>
                <Link
                  href="/self-drive"
                  className="hover:text-[#C5A059] transition-colors"
                >
                  Self-Drive Enquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.16em] text-[#C5A059] mb-5">
              Contact Information
            </h3>
            <div className="space-y-4 text-sm text-[#E5EBF2]/85">
              <div className="flex items-start gap-3">
                <MapPin
                  className="h-4 w-4 text-[#C5A059] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <p className="leading-relaxed">{BUSINESS.address}</p>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  className="h-4 w-4 text-[#C5A059] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <TrackedAnchor
                    href={BUSINESS.primaryPhoneHref}
                    eventName="phone_click"
                    eventParams={{
                      button_location: "footer_primary",
                      contact_method: "phone",
                      lead_type: "phone_call_initiated",
                    }}
                    className="block font-semibold text-white hover:text-[#C5A059] transition-colors"
                  >
                    Call: {BUSINESS.primaryPhoneDisplay}
                  </TrackedAnchor>
                  <TrackedAnchor
                    href={BUSINESS.secondaryPhoneHref}
                    eventName="phone_click"
                    eventParams={{
                      button_location: "footer_secondary",
                      contact_method: "phone",
                      lead_type: "phone_call_initiated",
                    }}
                    className="block text-xs text-[#E5EBF2]/75 hover:text-[#C5A059] transition-colors"
                  >
                    Alt: {BUSINESS.secondaryPhoneDisplay}
                  </TrackedAnchor>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <MessageCircle
                  className="h-4 w-4 text-emerald-400 shrink-0"
                  aria-hidden="true"
                />
                <TrackedAnchor
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="whatsapp_click"
                  eventParams={{
                    button_location: "footer_link",
                    contact_method: "whatsapp",
                    lead_type: "whatsapp_enquiry_initiated",
                  }}
                  className="font-medium text-white hover:text-[#C5A059] transition-colors"
                >
                  WhatsApp: {BUSINESS.whatsappDisplay}
                </TrackedAnchor>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <TrackedAnchor
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="whatsapp_click"
                  eventParams={{
                    button_location: "footer_button",
                    contact_method: "whatsapp",
                    lead_type: "whatsapp_enquiry_initiated",
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#C5A059]/45 bg-white/10 px-4 py-2 text-xs font-medium text-white hover:bg-[#C5A059] hover:text-[#252525] transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  WhatsApp Enquiry
                </TrackedAnchor>
                <TrackedAnchor
                  href={BUSINESS.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="click_directions"
                  eventParams={{
                    button_location: "footer",
                    contact_method: "directions",
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C5A059]/45 bg-white/10 px-4 py-2 text-xs font-medium text-white hover:bg-[#C5A059] hover:text-[#252525] transition-colors"
                >
                  Directions
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </TrackedAnchor>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Tagline Row */}
        <div className="mt-14 pt-8 border-t border-[#C5A059]/30 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p className="font-serif text-base italic text-[#C5A059]">
              {BUSINESS.tagline}
            </p>
            <p className="text-xs text-[#E5EBF2]/70">
              &copy; {currentYear} {BUSINESS.name}. All rights reserved.
              Alwal, Hyderabad, Telangana.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#E5EBF2]/80">
            <Link
              href="/privacy-policy"
              className="hover:text-[#C5A059] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-[#C5A059] transition-colors"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/#quick-booking"
              className="hover:text-[#C5A059] transition-colors"
            >
              Rental &amp; Booking Information
            </Link>
            <ConsentPreferencesButton className="hover:text-[#C5A059] transition-colors cursor-pointer" />
          </div>
        </div>
      </div>
    </footer>
  );
}
