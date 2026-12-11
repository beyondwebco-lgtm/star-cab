# Star Cab's — Google Ads Conversion Tracking Specification

**Google Ads Customer ID:** `893-931-9495`  
**Google Ads Tag ID:** `AW-18623156736`  
**GTM Container ID:** `GTM-MJQ4ZB39`  
**GA4 Measurement ID:** `G-HRW49G268H`

## 1. Measurement Architecture (Anti-Duplication Rule)
**Rule:** Use **one measurement method per conversion action**.
Do not import GA4 Key Events into Google Ads as Primary conversions if native Google Ads Conversion Tracking tags (`AW-18623156736/<LABEL>`) are firing via GTM for those same events.

## 2. Conversion Mapping Table

| Conversion Name | GTM Event Trigger | Conversion Tracking ID | Conversion Label | Classification | Counting Method | Testing Procedure |
|---|---|---|---|---|---|---|
| **Website Phone Click** | `CE - phone_click` (`phone_click`) | `18623156736` (`AW-18623156736`) | `p9pkCOW3ssodEICkm7BF` | **Secondary** (call initiation, not confirmed call/booking) | **One** | Click any phone link (`tel:+919866596584`); verify `phone_click` fires once in `dataLayer` with unique `event_id` and dialer opens immediately. |
| **WhatsApp Enquiry Click** | `CE - whatsapp_click` (`whatsapp_click`) | `18623156736` (`AW-18623156736`) | `umzPCPWPssodEICkm7BF` | **Secondary** (WhatsApp initiation, not confirmed booking) | **One** | Click any WhatsApp button or submit a valid `BookingEnquiryForm`; verify `whatsapp_click` fires once in `dataLayer`. |
| **Calls from Ads** | Google Ads Call Asset (Native) | `18623156736` | Managed by Google Ads | **Primary** | **One** | Enable Call Reporting in Google Ads Call Assets. |
| **Confirmed Booking (Offline Import)** | Future CRM / Offline Upload | `18623156736` | `<Future Offline Action>` | **Primary** (when active) | **One** | Upload `gclid` + conversion timestamp via Google Ads Offline Conversion Import once a backend/CRM is adopted. |

## 3. Verification Guardrails
- `booking_form_submit` **never** fires when the booking form has validation errors (`form_error` fires instead) or when the honeypot field is filled.
- `generate_lead` and `booking_confirmed` are **never** fired on static WhatsApp redirects or phone clicks.
- Rapid double-clicks and identical form re-submissions are deduped in `src/lib/analytics.ts` and `BookingEnquiryForm.tsx`.
