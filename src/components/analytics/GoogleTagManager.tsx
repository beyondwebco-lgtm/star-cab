"use client";

import React, { Suspense, useEffect, useRef } from "react";
import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { captureAttributionFromUrl } from "@/lib/attribution";
import { trackEvent } from "@/lib/analytics";
import { CONSENT_STORAGE_KEY } from "@/lib/consent";

const GTM_ID_PATTERN = /^GTM-[A-Z0-9]+$/i;
const GA4_ID_PATTERN = /^G-[A-Z0-9]+$/i;
const ADS_ID_PATTERN = /^AW-[0-9]+$/i;
const DEFAULT_GTM_ID = "GTM-MJQ4ZB39";
const DEFAULT_GA4_ID = "G-HRW49G268H";
const DEFAULT_GOOGLE_ADS_ID = "AW-8939319495";

function getValidatedGtmId(): string | null {
  const raw = process.env.NEXT_PUBLIC_GTM_ID?.trim() || DEFAULT_GTM_ID;
  if (!raw || !GTM_ID_PATTERN.test(raw)) return null;
  return raw.toUpperCase();
}

function getValidatedGa4Id(): string | null {
  const raw = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID?.trim() || DEFAULT_GA4_ID;
  if (!raw || !GA4_ID_PATTERN.test(raw)) return null;
  return raw.toUpperCase();
}

function getValidatedAdsId(): string | null {
  const raw = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim() || DEFAULT_GOOGLE_ADS_ID;
  if (!raw || !ADS_ID_PATTERN.test(raw)) return null;
  return raw.toUpperCase();
}

function RouteAndAttributionTrackerInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastTrackedPathRef = useRef<string | null>(null);

  useEffect(() => {
    const queryString = searchParams.toString();
    const fullPath = queryString ? `${pathname}?${queryString}` : pathname;

    // Always capture attribution params on landing or navigation
    captureAttributionFromUrl(pathname, searchParams);

    // Prevent duplicate page_view firing for the same URL state
    if (lastTrackedPathRef.current === fullPath) return;
    lastTrackedPathRef.current = fullPath;

    trackEvent(
      "page_view",
      {
        page_path: pathname,
        page_title: typeof document !== "undefined" ? document.title : undefined,
      },
      { dedupeKey: `page_view:${fullPath}`, dedupeWindowMs: 1000 }
    );
  }, [pathname, searchParams]);

  return null;
}

export function GoogleTagManagerHead() {
  const gtmId = getValidatedGtmId();
  const ga4Id = getValidatedGa4Id();
  const adsId = getValidatedAdsId();

  // Initialize dataLayer and Google Consent Mode v2 default BEFORE GTM/gtag loads.
  const consentInitScript = `
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
    (function(){
      var stored = null;
      try {
        var raw = window.localStorage.getItem('${CONSENT_STORAGE_KEY}');
        if (raw) stored = JSON.parse(raw);
      } catch(e) {}
      var analytics = (stored && stored.analytics_storage === 'granted') ? 'granted' : 'denied';
      var adStorage = (stored && stored.ad_storage === 'granted') ? 'granted' : 'denied';
      var adUser = (stored && stored.ad_user_data === 'granted') ? 'granted' : 'denied';
      var adPers = (stored && stored.ad_personalization === 'granted') ? 'granted' : 'denied';
      window.gtag('consent', 'default', {
        analytics_storage: analytics,
        ad_storage: adStorage,
        ad_user_data: adUser,
        ad_personalization: adPers,
        wait_for_update: 500
      });
      window.gtag('js', new Date());
      ${ga4Id ? `window.gtag('config', '${ga4Id}', { send_page_view: false });` : ""}
      ${adsId ? `window.gtag('config', '${adsId}');` : ""}
    })();
  `;

  return (
    <>
      <Script id="starcabs-consent-init" strategy="afterInteractive">
        {consentInitScript}
      </Script>

      {ga4Id && (
        <Script
          id="starcabs-gtag-loader"
          src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`}
          strategy="afterInteractive"
        />
      )}

      {gtmId && (
        <Script
          id="starcabs-gtm-loader"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${gtmId}');
            `,
          }}
        />
      )}

      <Suspense fallback={null}>
        <RouteAndAttributionTrackerInner />
      </Suspense>
    </>
  );
}

export function GoogleTagManagerNoScript() {
  const gtmId = getValidatedGtmId();
  if (!gtmId) return null;

  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
