import { NextRequest, NextResponse } from "next/server";
import { CANONICAL_ORIGIN, SECONDARY_DOMAINS } from "@/data/business";

const SECONDARY_HOST_SET = new Set<string>(SECONDARY_DOMAINS);

/**
 * Defense-in-depth host canonicalization proxy.
 * Redirects secondary/www domains permanently (308) to https://star-cabs.com
 * while preserving the full URL path and advertising query parameters
 * (gclid, gbraid, wbraid, utm_*).
 */
export function proxy(request: NextRequest) {
  const rawHost =
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    "";
  const hostname = rawHost.split(":")[0].toLowerCase();

  if (SECONDARY_HOST_SET.has(hostname)) {
    const targetUrl = new URL(
      `${request.nextUrl.pathname}${request.nextUrl.search}`,
      CANONICAL_ORIGIN
    );
    return NextResponse.redirect(targetUrl, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Exclude static files, images, fonts, and metadata routes so they are
     * served directly from Vercel Edge CDN without invoking Proxy/Middleware.
     */
    "/((?!_next/static|_next/image|images/|favicon\\.ico|robots\\.txt|sitemap\\.xml|.*\\.(?:webp|jpg|jpeg|png|svg|ico|woff2)).*)",
  ],
};
