# Star Cab's — Google Business Profile (GBP) Integration

## 1. Verified Business Details (Matched Across Website & Schema)
- **Business Name:** Star Cab's (Alternate: Star Cabs)
- **Founder:** K. Srikanth Goud
- **Established:** August 6, 2016
- **Address:** Plot No. 25, Banjara Village Colony, Risalabazar, Secunderabad – 500010, Telangana (Alwal / Bolarum)
- **Primary Phone:** `+91 98665 96584`
- **Secondary Phone:** `+91 70139 62181`
- **WhatsApp:** `https://wa.me/919866596584`
- **Google Maps CID URL:** `https://maps.google.com/maps?cid=9842419205037504600`
- **Google Place ID:** `ChIJOcjSs6qFyzsRWDi-nh5Ml4g`
- **Official Google Review Link:** `https://search.google.com/local/writereview?placeid=ChIJOcjSs6qFyzsRWDi-nh5Ml4g`
- **Website:** `https://star-cabs.com`

## 2. Website Integration Implemented
- `src/data/business.ts` stores the verified CID Maps URL, Place ID, and Review URL.
- `src/lib/seo.ts` (`getLocalBusinessJsonLd`) includes `hasMap`, `sameAs`, `PostalAddress`, and `ContactPoint` for both phone numbers.
- `src/components/sections/ContactSection.tsx` and all 8 Google Ads landing pages link directly to Google Maps (`click_directions` tracked) and the official Google Review page.
- No AI-generated premises photos or unverified customer reviews are published.

## 3. Manual GBP Actions Required
1. Verify that the Google Business Profile primary website URL is set to `https://star-cabs.com`.
2. Ensure primary phone (`+91 98665 96584`) and secondary phone (`+91 70139 62181`) match GBP.
3. Confirm and publish accurate operating hours directly in GBP (and optionally add `openingHoursSpecification` to `src/lib/seo.ts` once confirmed).
4. Upload real, verified photos of Star Cab's office and actual vehicles to GBP.
5. Link GBP to Google Ads for Location Assets.
