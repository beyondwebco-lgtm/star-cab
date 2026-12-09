# Star Cab's — Security & QA Report

## 1. Security Review (OWASP Principles)
- **XSS & Input Sanitization:**
  - `BookingEnquiryForm.tsx` strips `<`, `>`, and ASCII control characters from all user inputs before constructing WhatsApp messages.
  - React JSX escaping prevents reflected/stored XSS across all routes.
  - `JsonLd.tsx` serializes static/trusted TypeScript objects cleanly.
- **PII & Analytics Leakage Prevention:**
  - `src/lib/analytics.ts` enforces a `DISALLOWED_PII_KEYS` filter so `fullName`, `mobileNumber`, `email`, `pickupLocation`, `dropLocation`, and `additionalRequirements` are never pushed to `window.dataLayer`.
- **Security Headers & CSP (`next.config.ts`, `vercel.json`):**
  - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
  - `X-Frame-Options: SAMEORIGIN`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - `Content-Security-Policy` configured in `next.config.ts` allowing `self`, GTM, GA4, Google Ads, Google Maps, and Clarity while blocking `object-src 'none'` and restricting `form-action` to `'self' https://wa.me`.
- **Spam & Abuse Controls:**
  - Hidden honeypot field (`honeypot`) in `BookingEnquiryForm.tsx` silently drops bot submissions.
  - 2-second submit cooldown + duplicate submission signature check prevents accidental/automated double-firing.
  - Note: Because the site is static (WhatsApp-only enquiry with no backend database), server-side rate limiting is not applicable unless a backend API route is introduced later.
- **Open Redirects & External URLs:**
  - Host redirects in `vercel.json` and `src/proxy.ts` only redirect known `SECONDARY_DOMAINS` to the fixed `CANONICAL_ORIGIN` (`https://star-cabs.com`). No user-controlled redirect targets exist.
  - External links (`wa.me`, Google Maps, Google Reviews) use `rel="noopener noreferrer"`.
- **Secrets & Dependencies:**
  - Only public `NEXT_PUBLIC_*` variables are used in client code; no private API keys exist in the repository.
  - `npm install` audit reported `0 vulnerabilities`.

## 2. QA Verification Summary
- Verified via `npm run lint`, `npx tsc --noEmit`, `npm run build`, and automated Playwright E2E checks across desktop and mobile viewports (see final implementation report for exact command outputs).
