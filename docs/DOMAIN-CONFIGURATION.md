# Star Cab's — Domain & Redirect Configuration Guide

## 1. Canonical Domain Architecture
- **Primary Canonical Domain:** `https://star-cabs.com`
- **Secondary / Alias Domains (308 Permanent Redirect -> `https://star-cabs.com/:path*`):**
  - `https://www.star-cabs.com`
  - `https://star-cabs.org`
  - `https://www.star-cabs.org`
  - `https://star-cabs.online`
  - `https://www.star-cabs.online`

## 2. Implemented Redirect & Canonicalization Layers
1. **`vercel.json` Edge Redirects:** Host-matched `308` permanent redirects to `https://star-cabs.com/:path*`. Vercel edge redirects preserve path segments and all query parameters (`gclid`, `gbraid`, `wbraid`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`).
2. **`src/proxy.ts` (Next.js 16 Proxy):** Defense-in-depth host canonicalization checking `x-forwarded-host` / `host` and issuing a `308` redirect to `https://star-cabs.com` with full `pathname + search` preserved.
3. **Canonical URLs (`src/lib/seo.ts`):** Every page exports `alternates.canonical` pointing to `https://star-cabs.com/...`.
4. **No Redirect Chains:** Every secondary domain and `www` variant redirects in a **single hop** directly to `https://star-cabs.com`.

## 3. Vercel Dashboard Configuration (Manual)
1. Open the Vercel project -> **Settings -> Domains**.
2. Add `star-cabs.com` as the **Production** primary domain (no redirect).
3. Add `www.star-cabs.com`, `star-cabs.org`, `www.star-cabs.org`, `star-cabs.online`, and `www.star-cabs.online` in Vercel.
   - In Vercel UI, you may set each secondary/www domain to **Redirect to `star-cabs.com`** (308 Permanent), which aligns with `vercel.json` and `src/proxy.ts`.
4. Verify SSL/TLS certificates are provisioned for all 6 hostnames.

## 4. DNS Records Required at Your Registrar
Apply the following records for `star-cabs.com`, `star-cabs.org`, and `star-cabs.online`:

| Host / Name | Type | Value | Purpose |
|---|---|---|---|
| `@` (apex) | `A` | `76.76.21.21` | Points apex domain to Vercel Edge |
| `www` | `CNAME` | `cname.vercel-dns.com` | Points `www` subdomain to Vercel Edge |

> **Google Search Console Verification (DNS TXT):**
> Add the `TXT` record provided by Google Search Console on the `@` record of `star-cabs.com` (e.g. `google-site-verification=...`).
