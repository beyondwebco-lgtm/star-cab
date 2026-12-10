import { getAnalyticsCampaignParams } from "@/lib/attribution";

export type AnalyticsEventName =
  | "page_view"
  | "view_vehicle"
  | "vehicle_select"
  | "book_now_click"
  | "booking_start"
  | "booking_form_submit"
  | "whatsapp_click"
  | "phone_click"
  | "click_directions"
  | "form_error"
  | "generate_lead"
  | "booking_confirmed";

export interface AnalyticsEventParams {
  event_id?: string;
  page_path?: string;
  page_title?: string;
  vehicle_category?: string;
  vehicle_type?: string;
  vehicle_name?: string;
  trip_type?: string;
  service_type?: string;
  button_location?: string;
  contact_method?: "phone" | "whatsapp" | "directions" | "form";
  lead_type?:
    | "whatsapp_enquiry_initiated"
    | "phone_call_initiated"
    | "confirmed_booking";
  campaign_source?: string;
  campaign_medium?: string;
  campaign_name?: string;
  error_count?: number;
  error_fields?: string;
  environment?: "production" | "staging" | "development";
}

const DISALLOWED_PII_KEYS = new Set([
  "name",
  "fullName",
  "full_name",
  "phone",
  "mobile",
  "mobileNumber",
  "mobile_number",
  "email",
  "pickupLocation",
  "pickup_location",
  "dropLocation",
  "drop_location",
  "additionalRequirements",
  "additional_requirements",
]);

const recentEventTimestamps = new Map<string, number>();
const DEDUPE_WINDOW_MS = 1800;

export function generateEventId(prefix = "sc"): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function getEnvironmentName(): "production" | "staging" | "development" {
  if (typeof window !== "undefined") {
    const host = window.location.hostname.toLowerCase();
    if (host === "star-cabs.com") return "production";
    if (host.includes("vercel.app") || host.includes("staging")) return "staging";
    return "development";
  }
  return process.env.NODE_ENV === "production" ? "production" : "development";
}

function sanitizeEventPayload(
  params: Record<string, unknown>
): Record<string, unknown> {
  const clean: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(params)) {
    if (DISALLOWED_PII_KEYS.has(key)) continue;
    if (value === undefined || value === null || value === "") continue;
    clean[key] = value;
  }
  return clean;
}

export function trackEvent(
  event: AnalyticsEventName,
  params: AnalyticsEventParams = {},
  options?: { dedupeKey?: string; dedupeWindowMs?: number }
): string | null {
  if (typeof window === "undefined") return null;

  try {
    const now = Date.now();
    const dedupeKey =
      options?.dedupeKey ??
      `${event}:${params.page_path || window.location.pathname}:${params.button_location || ""}:${params.vehicle_name || ""}`;
    const windowMs = options?.dedupeWindowMs ?? DEDUPE_WINDOW_MS;

    const lastFired = recentEventTimestamps.get(dedupeKey);
    if (lastFired && now - lastFired < windowMs) {
      return null;
    }
    recentEventTimestamps.set(dedupeKey, now);

    // Periodically prune stale keys
    if (recentEventTimestamps.size > 100) {
      for (const [k, ts] of recentEventTimestamps.entries()) {
        if (now - ts > 10000) recentEventTimestamps.delete(k);
      }
    }

    const eventId = params.event_id || generateEventId(event);
    const campaign = getAnalyticsCampaignParams();
    const pagePath = params.page_path || window.location.pathname;

    const payload = sanitizeEventPayload({
      event,
      event_id: eventId,
      page_path: pagePath,
      environment: getEnvironmentName(),
      ...campaign,
      ...params,
    });

    const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push(payload);

    return eventId;
  } catch {
    // Analytics must never break user interactions
    return null;
  }
}
