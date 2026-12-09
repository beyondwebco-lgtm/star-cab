# Star Cab's — Google Ads Setup & Landing Page Guide

## 1. Account & Policy Readiness Checklist
- **Business Name:** Star Cab's (K. Srikanth Goud, Est. August 6, 2016)
- **Primary Domain:** `https://star-cabs.com`
- **Landing Pages (No Login Required, `AdsBot-Google` Allowed):**
  - `/airport-taxi-hyderabad`
  - `/outstation-cabs-hyderabad`
  - `/car-rental-hyderabad`
  - `/innova-crysta-rental-hyderabad`
  - `/tempo-traveller-rental-hyderabad`
  - `/bus-rental-hyderabad`
  - `/cab-service-alwal`
  - `/cab-service-secunderabad`
- **Policy Compliance:**
  - Privacy Policy (`/privacy-policy`) and Terms & Conditions (`/terms-and-conditions`) are linked in the footer.
  - No fabricated pricing, fake reviews, or misleading booking guarantees.
  - Google Consent Mode v2 is initialized before GTM loads.

## 2. Attribution & Auto-Tagging
1. **Enable Auto-Tagging** in Google Ads (`Account Settings -> Auto-tagging -> Tag the URL that people click through from my ad`).
2. **Supported Parameters Preserved Across Redirects & SPA Navigation:**
   - `gclid`, `gbraid`, `wbraid`
   - `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`
3. **Attribution Limitations (Important):**
   - **Telephone Calls (`click_call`):** Clicking a `tel:` link initiates a call on the user's device, but the website cannot verify whether the call connected or converted into a trip. Use Google Ads Call Extensions / Call Assets and Google Forwarding Numbers (where supported in India) for call-duration measurement.
   - **WhatsApp Conversations (`click_whatsapp` / `whatsapp_enquiry_initiated`):** Because the website is static and redirects to `wa.me/919866596584`, the website tracks **WhatsApp enquiry initiation**, not confirmed leads (`generate_lead`) or confirmed bookings (`booking_confirmed`).
   - **Offline Conversion Import Readiness:** Attribution parameters (`gclid`, `gbraid`, `wbraid`) are stored in `sessionStorage` and consent-aware `localStorage` (`src/lib/attribution.ts`) for future CRM/booking-backend offline conversion imports.

## 3. Manual Google Ads Actions Required
> These steps require manual access to the client's Google Ads account and were NOT executed automatically:
1. Link Google Ads to GA4 (only import secondary/non-duplicated events if not using native Google Ads tags).
2. Create Conversion Actions matching `docs/CONVERSION-TRACKING.md`.
3. Configure Call Assets with `+91 98665 96584`.
4. Add Location Asset by linking the verified Google Business Profile (`Place ID: ChIJOcjSs6qFyzsRWDi-nh5Ml4g`).
5. Review campaign budgets, bidding strategy, and ad copy before enabling any spend.
