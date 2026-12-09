# Star Cab's — Google Analytics 4 (GA4) Events & Key Events Guide

## 1. Event Inventory (Zero PII)
All events are pushed via `trackEvent()` in `src/lib/analytics.ts` with a strict PII filter that strips `fullName`, `mobileNumber`, `email`, `pickupLocation`, `dropLocation`, and `additionalRequirements`.

| Event Name | When It Fires | Key Parameters |
|---|---|---|
| `page_view` | Initial load & SPA route changes (deduped per URL) | `event_id`, `page_path`, `page_title`, `campaign_source`, `campaign_medium`, `campaign_name` |
| `view_vehicle` | Clicking "Enquire Now" on a `VehicleCard` | `event_id`, `vehicle_type`, `vehicle_name`, `button_location` |
| `select_vehicle` | Clicking "Enquire Now" or "WhatsApp" on a `VehicleCard` | `event_id`, `vehicle_type`, `vehicle_name`, `button_location` |
| `booking_start` | First interaction with any field in `BookingEnquiryForm` | `event_id`, `button_location`, `vehicle_type`, `vehicle_name`, `service_type` |
| `form_error` | Client-side validation failure on form submit | `event_id`, `button_location`, `error_count`, `error_fields` |
| `whatsapp_enquiry_initiated` | Valid `BookingEnquiryForm` submit opening WhatsApp enquiry | `event_id`, `lead_type: "whatsapp_enquiry_initiated"`, `contact_method: "whatsapp"`, `vehicle_type`, `vehicle_name`, `service_type` |
| `generate_lead` | **Reserved** — NOT fired on static WhatsApp redirect; for actual backend-received enquiries only | `event_id`, `contact_method: "form"`, `vehicle_type`, `vehicle_name`, `service_type` |
| `click_call` | Clicking any `tel:` link (Navbar, MobileBottomBar, Footer, Contact, Landing pages) | `event_id`, `button_location`, `contact_method: "phone"`, `lead_type: "phone_call_initiated"` |
| `click_whatsapp` | Clicking any WhatsApp CTA link | `event_id`, `button_location`, `contact_method: "whatsapp"`, `lead_type: "whatsapp_enquiry_initiated"` |
| `click_directions` | Clicking Google Maps Directions links | `event_id`, `button_location`, `contact_method: "directions"` |
| `booking_confirmed` | **Reserved** — NOT fired on static WhatsApp site; for future backend/CRM only | `event_id`, `lead_type: "confirmed_booking"` |

## 2. GA4 Custom Dimensions & Key Events Setup (Manual)
1. In GA4 (`Admin -> Data display -> Custom definitions`), register event-scoped custom dimensions for:
   - `vehicle_type`
   - `vehicle_name`
   - `service_type`
   - `button_location`
   - `contact_method`
   - `lead_type`
   - `environment`
2. In GA4 (`Admin -> Data display -> Events`), mark the following as **Key Events**:
   - `whatsapp_enquiry_initiated`
   - `click_call`
   - `click_whatsapp`
3. Verify events in **GA4 DebugView** using GTM Preview mode.
4. Filter out internal/dev traffic by creating a GA4 data filter on `environment != production` if testing on staging/localhost.
