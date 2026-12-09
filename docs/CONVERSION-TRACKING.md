# Star Cab's — Google Ads Conversion Tracking Specification

## 1. Measurement Architecture (Anti-Duplication Rule)
**Rule:** Use **one measurement method per conversion action**.
Because GTM fires native Google Ads Conversion Tracking tags directly on `whatsapp_enquiry_initiated`, `click_call`, and `click_whatsapp`, **do NOT** also import those same GA4 Key Events into Google Ads as Primary conversions. Keep GA4 Key Events for Analytics reporting only, or import only as Secondary if needed.

## 2. Conversion Mapping Table

| Conversion Name | GTM Event Trigger | Required Ads Conversion ID | Conversion Label | Classification | Counting Method | Testing Procedure |
|---|---|---|---|---|---|---|
| **WhatsApp Booking Form Enquiry** | `CE - whatsapp_enquiry_initiated` | `AW-XXXXXXXXX` (from Google Ads) | `<Label from Google Ads>` | **Secondary** (enquiry initiation, not confirmed booking) | **One** (per ad click/user) | Fill all required fields in `BookingEnquiryForm`, submit, verify `whatsapp_enquiry_initiated` in GTM Preview & tag firing once with unique `event_id`. |
| **Website Phone Call Click** | `CE - click_call` | `AW-XXXXXXXXX` | `<Label from Google Ads>` | **Primary** | **One** | Click phone link in Navbar, MobileBottomBar, Footer, or Landing page; verify `click_call` fires once and `tel:+919866596584` opens. |
| **Website WhatsApp Button Click** | `CE - click_whatsapp` | `AW-XXXXXXXXX` | `<Label from Google Ads>` | **Secondary** (or Primary if desired, avoid overlap with form) | **One** | Click WhatsApp button on VehicleCard, Footer, or Landing page; verify `click_whatsapp` fires once. |
| **Calls from Ads** | Google Ads Call Asset (Native) | Managed by Google Ads | N/A | **Primary** | **One** | Enable Call Reporting in Google Ads Call Assets; test live ad preview. |
| **Google Maps Directions Click** | `CE - click_directions` | `AW-XXXXXXXXX` | `<Label from Google Ads>` | **Secondary** | **One** | Click Directions link on Contact or Landing page; verify `click_directions` fires. |
| **Confirmed Booking (Offline Import)** | Future CRM / Offline Upload | `AW-XXXXXXXXX` | `<Offline Label>` | **Primary** (when active) | **One** | Upload `gclid` + conversion timestamp via Google Ads Offline Conversion Import once backend/CRM is adopted. |

## 3. Verification Guardrails
- `whatsapp_enquiry_initiated` **never** fires when the booking form has validation errors (`form_error` fires instead) or when the honeypot field is filled.
- `generate_lead` and `booking_confirmed` are **never** fired on static WhatsApp redirects or phone clicks.
- Rapid double-clicks and identical form re-submissions are deduped in `src/lib/analytics.ts` and `BookingEnquiryForm.tsx`.
