# Star Cab's — Technical SEO & Google Search Console Setup

## 1. Implemented Technical SEO
- **Canonical URLs & Metadata (`src/lib/seo.ts`, `src/app/layout.tsx`):**
  - Every public page and all 8 landing pages export unique `title`, `description`, `keywords`, `alternates.canonical`, Open Graph tags, and Twitter card metadata.
- **Dynamic Sitemap (`src/app/sitemap.ts`):**
  - Generates `/sitemap.xml` covering all core pages, fleet category pages, legal pages, and all 8 dedicated landing pages on `https://star-cabs.com`.
- **`robots.txt` (`src/app/robots.ts`):**
  - Explicitly allows `*`, `Googlebot`, and `AdsBot-Google` across `/` and declares `Sitemap: https://star-cabs.com/sitemap.xml`.
- **Structured Data (`src/lib/seo.ts`, `src/components/seo/JsonLd.tsx`):**
  - `LocalBusiness` + `AutoRental` + `Service` in `RootLayout`.
  - `TaxiService`, `BreadcrumbList`, and `FAQPage` on each of the 8 landing pages.
  - No fake `AggregateRating` or `Review` schema.

## 2. Google Search Console (GSC) Setup Steps (Manual)
1. Go to [Google Search Console](https://search.google.com/search-console).
2. Click **Add Property -> Domain** and enter `star-cabs.com`.
3. Copy the DNS `TXT` record and add it to `star-cabs.com` DNS settings. Click **Verify**.
4. *(Optional HTML Meta Verification)*: Set `NEXT_PUBLIC_GSC_VERIFICATION=<token>` in Vercel Environment Variables; `src/app/layout.tsx` automatically renders `<meta name="google-site-verification" ... />`.
5. Submit `https://star-cabs.com/sitemap.xml` under **Indexing -> Sitemaps**.
6. Use **URL Inspection** to request indexing for `/` and the 8 new landing pages.
7. Monitor **Core Web Vitals**, **Page Indexing**, and **Search Performance** after launch.
