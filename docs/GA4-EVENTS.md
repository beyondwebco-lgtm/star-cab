# Star Cab's — Google Analytics 4 (GA4) Events & Key Events Guide

## 1. Event Inventory (Zero PII)
All events are pushed via `trackEvent()` in `src/lib/analytics.ts` with a strict PII filter that strips `fullName`, `mobileNumber`, `email`, `pickupLocation`, `dropLocation`, and `additionalRequirements`.

| Event Name | When It Fires | Key Parameters |
|---|---|---|
| `page_view` | Initial load & SPA route changes (deduped per URL) | `event_id`, `page_path`, `page_title`, `campaign_source`, `campaign_medium`, `campaign_name` |
| `vehicle_select` | Clicking "Book This Car" on Hero Carousel or "Enquire Now" / "WhatsApp" on `VehicleCard` | `event_id`, `vehicle_category`, `vehicle_name`, `trip_type`, `button_location` |
| `book_now_click` | Clicking "Book Now", "Book This Car", "Enquire Now", or "Quick Booking Form" CTAs | `event_id`, `vehicle_category`, `vehicle_name`, `trip_type`, `button_location` |
| `booking_start` | First interaction with any field in `BookingEnquiryForm` | `event_id`, `button_location`, `vehicle_type`, `vehicle_name`, `service_type` |
| `form_error` | Client-side validation failure on form submit | `event_id`, `button_location`, `error_count`, `error_fields` |
| `booking_form_submit` | Valid `BookingEnquiryForm` submit immediately before WhatsApp redirect | `event_id`, `lead_type: "whatsapp_enquiry_initiated"`, `contact_method: "whatsapp"`, `vehicle_category`, `vehicle_name`, `trip_type`, `button_location` |
| `phone_click` | Clicking any `tel:` link (Navbar, MobileBottomBar, Hero, Footer, Contact, Landing pages, Form) | `event_id`, `button_location`, `contact_method: "phone"`, `lead_type: "phone_call_initiated"` |
| `whatsapp_click` | Clicking any WhatsApp CTA link | `event_id`, `button_location`, `contact_method: "whatsapp"`, `lead_type: "whatsapp_enquiry_initiated"`, `vehicle_category`, `vehicle_name`, `trip_type` |
| `click_directions` | Clicking Google Maps Directions links | `event_id`, `button_location`, `contact_method: "directions"` |
| `generate_lead` / `booking_confirmed` | **Reserved** — NOT fired on static WhatsApp redirect | `event_id` |

## 2. GA4 Custom Dimensions & Key Events Setup (Manual)
1. In GA4 (`G-HRW49G268H` -> `Admin -> Data display -> Custom definitions`), register event-scoped custom dimensions for:
   - `vehicle_category`
   - `vehicle_name`
   - `trip_type`
   - `button_location`
   - `contact_method`
   - `lead_type`
   - `environment`
2. Mark `booking_form_submit`, `phone_click`, and `whatsapp_click` as **Key Events** in GA4 if desired.
3. Verify events in **GA4 DebugView** using GTM Preview mode.
