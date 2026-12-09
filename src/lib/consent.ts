export type ConsentStatus = "granted" | "denied";

export interface ConsentPreferences {
  analytics_storage: ConsentStatus;
  ad_storage: ConsentStatus;
  ad_user_data: ConsentStatus;
  ad_personalization: ConsentStatus;
  updatedAt: string;
}

export const CONSENT_STORAGE_KEY = "starcabs_consent_v1";

export const DEFAULT_CONSENT: ConsentPreferences = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  updatedAt: "",
};

export function readStoredConsent(): ConsentPreferences | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
    if (
      (parsed.analytics_storage === "granted" || parsed.analytics_storage === "denied") &&
      (parsed.ad_storage === "granted" || parsed.ad_storage === "denied")
    ) {
      return {
        analytics_storage: parsed.analytics_storage,
        ad_storage: parsed.ad_storage,
        ad_user_data: parsed.ad_user_data === "granted" ? "granted" : "denied",
        ad_personalization:
          parsed.ad_personalization === "granted" ? "granted" : "denied",
        updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : "",
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function applyConsentUpdate(prefs: Omit<ConsentPreferences, "updatedAt">): ConsentPreferences {
  const full: ConsentPreferences = {
    ...prefs,
    updatedAt: new Date().toISOString(),
  };

  if (typeof window === "undefined") return full;

  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(full));

    const w = window as unknown as {
      dataLayer?: Record<string, unknown>[];
      gtag?: (...args: unknown[]) => void;
    };
    w.dataLayer = w.dataLayer || [];
    if (typeof w.gtag === "function") {
      w.gtag("consent", "update", {
        analytics_storage: full.analytics_storage,
        ad_storage: full.ad_storage,
        ad_user_data: full.ad_user_data,
        ad_personalization: full.ad_personalization,
      });
    } else {
      w.dataLayer.push([
        "consent",
        "update",
        {
          analytics_storage: full.analytics_storage,
          ad_storage: full.ad_storage,
          ad_user_data: full.ad_user_data,
          ad_personalization: full.ad_personalization,
        },
      ] as unknown as Record<string, unknown>);
    }

    w.dataLayer.push({
      event: "consent_update",
      analytics_storage: full.analytics_storage,
      ad_storage: full.ad_storage,
    });
  } catch {
    // Never allow consent storage errors to impact site functionality
  }

  return full;
}

export function hasAnalyticsOrAdConsent(): boolean {
  const stored = readStoredConsent();
  if (!stored) return false;
  return stored.analytics_storage === "granted" || stored.ad_storage === "granted";
}
