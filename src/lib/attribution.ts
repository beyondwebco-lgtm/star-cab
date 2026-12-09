import { hasAnalyticsOrAdConsent } from "@/lib/consent";

export interface AttributionRecord {
  gclid?: string;
  gbraid?: string;
  wbraid?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  landing_page?: string;
  captured_at?: string;
}

const SESSION_ATTR_KEY = "starcabs_attr_session_v1";
const PERSISTENT_ATTR_KEY = "starcabs_attr_persist_v1";

const TRACKED_PARAMS = [
  "gclid",
  "gbraid",
  "wbraid",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

function sanitizeParam(val: string | null): string | undefined {
  if (!val) return undefined;
  const cleaned = val.replace(/[^\w.\-:@/+ ]/g, "").trim().slice(0, 200);
  return cleaned || undefined;
}

export function captureAttributionFromUrl(
  pathname: string,
  searchParams: URLSearchParams | ReadonlyURLSearchParamsLike
): AttributionRecord {
  const existing = getStoredAttribution();
  const incoming: AttributionRecord = {};
  let hasNewParam = false;

  for (const key of TRACKED_PARAMS) {
    const val = sanitizeParam(searchParams.get(key));
    if (val) {
      incoming[key] = val;
      hasNewParam = true;
    }
  }

  if (!hasNewParam) {
    return existing;
  }

  const merged: AttributionRecord = {
    ...existing,
    ...incoming,
    landing_page: existing.landing_page || pathname,
    captured_at: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem(SESSION_ATTR_KEY, JSON.stringify(merged));
      if (hasAnalyticsOrAdConsent()) {
        window.localStorage.setItem(PERSISTENT_ATTR_KEY, JSON.stringify(merged));
      }
    } catch {
      // Ignore storage quota or privacy mode errors
    }
  }

  return merged;
}

export function getStoredAttribution(): AttributionRecord {
  if (typeof window === "undefined") return {};
  try {
    const sessionRaw = window.sessionStorage.getItem(SESSION_ATTR_KEY);
    if (sessionRaw) {
      return JSON.parse(sessionRaw) as AttributionRecord;
    }
    if (hasAnalyticsOrAdConsent()) {
      const persistRaw = window.localStorage.getItem(PERSISTENT_ATTR_KEY);
      if (persistRaw) {
        return JSON.parse(persistRaw) as AttributionRecord;
      }
    }
  } catch {
    // Ignore storage errors
  }
  return {};
}

export function getAnalyticsCampaignParams(): {
  campaign_source?: string;
  campaign_medium?: string;
  campaign_name?: string;
} {
  const attr = getStoredAttribution();
  const inferredSource =
    attr.utm_source ||
    (attr.gclid || attr.gbraid || attr.wbraid ? "google" : undefined);
  const inferredMedium =
    attr.utm_medium ||
    (attr.gclid || attr.gbraid || attr.wbraid ? "cpc" : undefined);

  return {
    ...(inferredSource ? { campaign_source: inferredSource } : {}),
    ...(inferredMedium ? { campaign_medium: inferredMedium } : {}),
    ...(attr.utm_campaign ? { campaign_name: attr.utm_campaign } : {}),
  };
}

interface ReadonlyURLSearchParamsLike {
  get(name: string): string | null;
}
