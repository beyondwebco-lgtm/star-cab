# Star Cab's — Google Tag Manager (GTM) Configuration

## 1. Website Implementation (Single GTM Layer)
- **Container Loader:** `src/components/analytics/GoogleTagManager.tsx`
- **GTM Container ID:** `GTM-MJQ4ZB39` (`NEXT_PUBLIC_GTM_ID`) — **single tracking management layer** (no direct `gtag.js` loader on the site, preventing duplicate GA4/Google Ads tags).
- **GA4 Measurement ID (Configured inside GTM):** `G-HRW49G268H` (`send_page_view: false`)
- **Google Ads Customer ID:** `893-931-9495`
- **Google Ads Tag ID (Configure inside GTM):** `AW-18623156736`
- **Consent Mode v2:** Initialized via `starcabs-consent-init` BEFORE GTM loads (`analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization` default to `denied` until user consent is granted via `ConsentBanner`).

## 2. GTM Configuration Matrix

### Built-in & Data Layer Variables (DLV)
| Variable Name | Type | Data Layer Variable Name |
|---|---|---|
| `DLV - event_id` | Data Layer Variable | `event_id` |
| `DLV - page_path` | Data Layer Variable | `page_path` |
| `DLV - page_title` | Data Layer Variable | `page_title` |
| `DLV - vehicle_category` | Data Layer Variable | `vehicle_category` |
| `DLV - vehicle_name` | Data Layer Variable | `vehicle_name` |
| `DLV - trip_type` | Data Layer Variable | `trip_type` |
| `DLV - button_location` | Data Layer Variable | `button_location` |
| `DLV - contact_method` | Data Layer Variable | `contact_method` |
| `DLV - lead_type` | Data Layer Variable | `lead_type` |
| `DLV - campaign_source` | Data Layer Variable | `campaign_source` |
| `DLV - campaign_medium` | Data Layer Variable | `campaign_medium` |
| `DLV - campaign_name` | Data Layer Variable | `campaign_name` |
| `DLV - environment` | Data Layer Variable | `environment` |
| `Const - GA4 Measurement ID` | Constant | `G-HRW49G268H` |
| `Const - Google Ads ID` | Constant | `AW-18623156736` |
| `Const - Ads Conversion ID` | Constant | `18623156736` |

### Triggers
| Trigger Name | Trigger Type | Event Name / Condition |
|---|---|---|
| `All Pages - Initialization` | Initialization - All Pages | Built-in |
| `CE - page_view` | Custom Event | `page_view` |
| `CE - vehicle_select` | Custom Event | `vehicle_select` |
| `CE - book_now_click` | Custom Event | `book_now_click` |
| `CE - booking_start` | Custom Event | `booking_start` |
| `CE - booking_form_submit` | Custom Event | `booking_form_submit` |
| `CE - phone_click` | Custom Event | `phone_click` |
| `CE - whatsapp_click` | Custom Event | `whatsapp_click` |
| `CE - click_directions` | Custom Event | `click_directions` |
| `CE - form_error` | Custom Event | `form_error` |

### Tags
| Tag Name | Tag Type | Firing Trigger | Key Configuration |
|---|---|---|---|
| `Google Tag - GA4 Config` | Google Tag | `All Pages - Initialization` | Tag ID: `{{Const - GA4 Measurement ID}}`; Config param `send_page_view: false` (prevents duplicate page_view) |
| `Google Tag - Ads Config` | Google Tag | `All Pages - Initialization` | Tag ID: `{{Const - Google Ads ID}}` |
| `Conversion Linker` | Conversion Linker | `All Pages - Initialization` | Stores `_gcl_aw` cookie for attribution |
| `GA4 - page_view` | GA4 Event | `CE - page_view` | Event Name: `page_view`; Params: `page_path`, `page_title`, `event_id` |
| `GA4 - Lead & Engagement Events` | GA4 Event | `CE - vehicle_select`, `CE - book_now_click`, `CE - booking_start`, `CE - booking_form_submit`, `CE - phone_click`, `CE - whatsapp_click`, `CE - click_directions`, `CE - form_error` | Event Name: `{{Event}}`; Include DLVs (`event_id`, `vehicle_category`, `vehicle_name`, `trip_type`, `button_location`, `contact_method`, `lead_type`) |
| `Ads Conv - Phone Click` | Google Ads Conversion Tracking | `CE - phone_click` | Conversion ID: `18623156736`, Conversion Label: `p9pkCOW3ssodEICkm7BF`; Order ID: `{{DLV - event_id}}`; Secondary, Count One |
| `Ads Conv - WhatsApp Click` | Google Ads Conversion Tracking | `CE - whatsapp_click` | Conversion ID: `18623156736`, Conversion Label: `umzPCPWPssodEICkm7BF`; Order ID: `{{DLV - event_id}}`; Secondary, Count One |

## 3. Manual GTM Steps (or Import `docs/gtm-container-GTM-MJQ4ZB39.json`)
1. Open Google Tag Manager (`GTM-MJQ4ZB39`).
2. Either import `docs/gtm-container-GTM-MJQ4ZB39.json` via **Admin -> Import Container** (Merge/Overwrite carefully after inspecting existing tags) or create the Variables, Triggers, and Tags listed above manually.
3. Enable **Consent Overview** in Container Settings (`Admin -> Container Settings -> Enable consent overview`).
4. Verify in **GTM Preview (Tag Assistant)** that:
   - `Google Tag - Ads Config` (`AW-18623156736`) and `Conversion Linker` fire once on initialization.
   - `Ads Conv - Phone Click` (`18623156736` / `p9pkCOW3ssodEICkm7BF`) fires **only** on `phone_click`.
   - `Ads Conv - WhatsApp Click` (`18623156736` / `umzPCPWPssodEICkm7BF`) fires **only** on `whatsapp_click`.
5. Publish the GTM container version.
