import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { BUSINESS } from "@/data/business";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy | Star Cab's",
  description:
    "Privacy Policy for Star Cab's — how enquiry information shared via phone or WhatsApp is handled.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />
      <PageHero
        eyebrow="Legal Information"
        title="Privacy"
        accentWord="Policy"
        description="How Star Cab's handles your booking enquiry information when you connect with us via phone or WhatsApp."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />

      <section className="py-16 lg:py-24 bg-[#FAFAFA] text-[#0B0D10]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base leading-relaxed text-[#434852]">
          <div>
            <h2 className="font-heading text-xl font-semibold text-[#0B0D10] mb-3">
              1. Overview
            </h2>
            <p>
              {BUSINESS.name} (founded by {BUSINESS.founder}, located at{" "}
              {BUSINESS.address}) operates this static website to showcase our
              vehicle rental services and allow prospective customers to initiate
              telephone or WhatsApp booking enquiries.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-semibold text-[#0B0D10] mb-3">
              2. Enquiry Data &amp; WhatsApp Redirection
            </h2>
            <p>
              This website does not store your form submissions in an online
              database or process online payments. When you submit the Booking
              Enquiry Form, the details you enter (such as your name, mobile
              number, vehicle preference, pickup/drop locations, travel dates,
              and passenger count) are formatted directly in your browser into a
              structured WhatsApp message addressed to our official WhatsApp
              number ({BUSINESS.whatsappDisplay}).
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-semibold text-[#0B0D10] mb-3">
              3. Purpose of Information
            </h2>
            <p>
              Information shared directly via WhatsApp or telephone is used
              solely to verify vehicle availability, share rental pricing,
              confirm eligibility/documentation (for self-drive requests where
              applicable), and coordinate your requested travel service.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-semibold text-[#0B0D10] mb-3">
              4. Analytics, Advertising Attribution &amp; Consent Controls
            </h2>
            <p>
              With your consent via our Privacy &amp; Analytics banner (or
              &ldquo;Privacy Choices&rdquo; in the footer), we use Google Tag
              Manager and Google Analytics 4 to measure website traffic, service
              page engagement, and advertising campaign attribution (such as
              Google Ads click identifiers and UTM parameters). We strictly
              prohibit sending personal enquiry details—including your name,
              mobile number, email address, or exact pickup/drop addresses—to
              analytics or advertising pixels.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-semibold text-[#0B0D10] mb-3">
              5. Third-Party Services
            </h2>
            <p>
              Our Contact page embeds Google Maps to display our verified office
              location, and enquiry buttons redirect to WhatsApp. Interactions
              with Google Maps or WhatsApp are governed by their respective
              privacy policies.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-semibold text-[#0B0D10] mb-3">
              6. Contact Us
            </h2>
            <p>
              For questions regarding this Privacy Policy or your enquiry
              details, please call {BUSINESS.name} at{" "}
              <a
                href={BUSINESS.primaryPhoneHref}
                className="font-semibold text-[#0B0D10] underline decoration-[#C9A86A]"
              >
                {BUSINESS.primaryPhoneDisplay}
              </a>{" "}
              or{" "}
              <a
                href={BUSINESS.secondaryPhoneHref}
                className="font-semibold text-[#0B0D10] underline decoration-[#C9A86A]"
              >
                {BUSINESS.secondaryPhoneDisplay}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
