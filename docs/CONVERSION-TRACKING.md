# Star Cab's — Google Ads Conversion Tracking Specification

**Google Ads Tag ID:** `AW-8939319495`  
**GTM Container ID:** `GTM-MJQ4ZB39`  
**GA4 Measurement ID:** `G-HRW49G268H`

## 1. Measurement Architecture (Anti-Duplication Rule)
**Rule:** Use **one measurement method per conversion action**.
Do not import GA4 Key Events into Google Ads as Primary conversions if native Google Ads Conversion Tracking tags (`AW-8939319495/<LABEL>`) are firing via GTM for those same events.

## 2. Conversion Mapping Table

| Conversion Name | GTM Event Trigger | Google Ads Tag ID | Conversion Label | Classification | Counting Method | Testing Procedure |
|---|---|---|---|---|---|---|
| **WhatsApp Booking Form Submit** | `CE - booking_form_submit` | `AW-8939319495` | `<MISSING - retrieve from Google Ads>` | **Secondary** (enquiry initiation, not confirmed booking) | **One** | Fill all required fields in `BookingEnquiryForm`, submit, verify `booking_form_submit` fires once in `dataLayer` with unique `event_id` right before WhatsApp redirect. |
| **Website Phone Call Click** | `CE - phone_click` | `AW-8939319495` *(verify in Google Ads)* | `<MISSING - retrieve from Google Ads>` | **Secondary** (call initiation, not confirmed booking) | **One** | Click any phone link; verify `phone_click` fires once in `dataLayer` and `tel:+919866596584` opens immediately. |
| **Website WhatsApp Button Click** | `CE - whatsapp_click` | `AW-8939319495` | `<MISSING - retrieve from Google Ads>` | **Secondary** | **One** | Click any WhatsApp button; verify `whatsapp_click` fires once in `dataLayer`. |
| **Calls from Ads** | Google Ads Call Asset (Native) | `AW-8939319495` | Managed by Google Ads | **Primary** | **One** | Enable Call Reporting in Google Ads Call Assets. |
| **Confirmed Booking (Offline Import)** | Future CRM / Offline Upload | `AW-8939319495` | `<MISSING - retrieve from Google Ads>` | **Primary** (when active) | **One** | Upload `gclid` + conversion timestamp via Google Ads Offline Conversion Import once a backend/CRM is adopted. |

## 3. Verification Guardrails
- `booking_form_submit` **never** fires when the booking form has validation errors (`form_error` fires instead) or when the honeypot field is filled.
- `generate_lead` and `booking_confirmed` are **never** fired on static WhatsApp redirects or phone clicks.
- Rapid double-clicks and identical form re-submissions are deduped in `src/lib/analytics.ts` and `BookingEnquiryForm.tsx`.
