# Star Cab's — Google Tag Manager (GTM) Configuration

## 1. Website Implementation
- **Container Loader:** `src/components/analytics/GoogleTagManager.tsx`
- **Environment Variable:** `NEXT_PUBLIC_GTM_ID` (defaults to `GTM-MJQ4ZB39`)
- **Consent Mode v2:** Initialized via `starcabs-consent-init` BEFORE GTM loads (`analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization` default to `denied` until user consent is granted via `ConsentBanner`).
- **No Duplicate Tags:** GA4 and Google Ads tags must be managed **exclusively inside GTM** when `NEXT_PUBLIC_GTM_ID` is set. Do not add separate `gtag.js` scripts for GA4 or Ads.

## 2. GTM Configuration Matrix

### Built-in & Data Layer Variables (DLV)
| Variable Name | Type | Data Layer Variable Name |
|---|---|---|
| `DLV - event_id` | Data Layer Variable | `event_id` |
| `DLV - page_path` | Data Layer Variable | `page_path` |
| `DLV - page_title` | Data Layer Variable | `page_title` |
| `DLV - vehicle_type` | Data Layer Variable | `vehicle_type` |
| `DLV - vehicle_name` | Data Layer Variable | `vehicle_name` |
| `DLV - service_type` | Data Layer Variable | `service_type` |
| `DLV - button_location` | Data Layer Variable | `button_location` |
| `DLV - contact_method` | Data Layer Variable | `contact_method` |
| `DLV - lead_type` | Data Layer Variable | `lead_type` |
| `DLV - campaign_source` | Data Layer Variable | `campaign_source` |
| `DLV - campaign_medium` | Data Layer Variable | `campaign_medium` |
| `DLV - campaign_name` | Data Layer Variable | `campaign_name` |
| `DLV - environment` | Data Layer Variable | `environment` |
| `Const - GA4 Measurement ID` | Constant | `<YOUR_GA4_MEASUREMENT_ID>` |
| `Const - Google Ads ID` | Constant | `<YOUR_AW_CONVERSION_ID>` |

### Triggers
| Trigger Name | Trigger Type | Event Name / Condition |
|---|---|---|
| `All Pages - Initialization` | Initialization - All Pages | Built-in |
| `CE - page_view` | Custom Event | `page_view` |
| `CE - view_vehicle` | Custom Event | `view_vehicle` |
| `CE - select_vehicle` | Custom Event | `select_vehicle` |
| `CE - booking_start` | Custom Event | `booking_start` |
| `CE - whatsapp_enquiry_initiated` | Custom Event | `whatsapp_enquiry_initiated` |
| `CE - generate_lead` | Custom Event | `generate_lead` (reserved for backend-received enquiries) |
| `CE - click_call` | Custom Event | `click_call` |
| `CE - click_whatsapp` | Custom Event | `click_whatsapp` |
| `CE - click_directions` | Custom Event | `click_directions` |
| `CE - form_error` | Custom Event | `form_error` |

### Tags
| Tag Name | Tag Type | Firing Trigger | Key Configuration |
|---|---|---|---|
| `Google Tag - GA4 Config` | Google Tag | `All Pages - Initialization` | Tag ID: `{{Const - GA4 Measurement ID}}`; Config param `send_page_view: false` (prevents duplicate page_view!) |
| `Google Tag - Ads Config` | Google Tag | `All Pages - Initialization` | Tag ID: `{{Const - Google Ads ID}}` |
| `Conversion Linker` | Conversion Linker | `All Pages - Initialization` | Enable linking across domains if needed; stores `_gcl_aw` cookie |
| `GA4 - page_view` | GA4 Event | `CE - page_view` | Event Name: `page_view`; Params: `page_location`, `page_path`, `page_title`, `event_id` |
| `GA4 - Lead & Engagement Events` | GA4 Event | `CE - view_vehicle`, `CE - select_vehicle`, `CE - booking_start`, `CE - whatsapp_enquiry_initiated`, `CE - click_call`, `CE - click_whatsapp`, `CE - click_directions`, `CE - form_error` | Event Name: `{{Event}}`; Include DLVs (`event_id`, `vehicle_type`, `vehicle_name`, `service_type`, `button_location`, `contact_method`, `lead_type`) |
| `Ads Conv - WhatsApp Booking Form` | Google Ads Conversion Tracking | `CE - whatsapp_enquiry_initiated` | Conversion ID + Label (Secondary/Enquiry); Order/Transaction ID: `{{DLV - event_id}}` |
| `Ads Conv - Phone Call Click` | Google Ads Conversion Tracking | `CE - click_call` | Conversion ID + Label; Transaction ID: `{{DLV - event_id}}` |
| `Ads Conv - Direct WhatsApp Click` | Google Ads Conversion Tracking | `CE - click_whatsapp` | Conversion ID + Label; Transaction ID: `{{DLV - event_id}}` |

## 3. Manual GTM Steps
1. Open Google Tag Manager and select the workspace for `star-cabs.com`.
2. Enable **Consent Overview** in Container Settings (`Admin -> Container Settings -> Enable consent overview`).
3. Create the Variables, Triggers, and Tags listed in the matrix above.
4. Set `send_page_view: false` on the base Google Tag so `CE - page_view` is the single source of truth for SPA route tracking.
5. Test with **GTM Preview (Tag Assistant)** and publish the container version.
