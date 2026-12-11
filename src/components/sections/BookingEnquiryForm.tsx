"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, ExternalLink, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { VEHICLE_CATEGORY_OPTIONS, VEHICLES } from "@/data/fleet";
import { generateEventId, trackEvent } from "@/lib/analytics";

const TRAVEL_TYPES = [
  "One Way",
  "Round Trip",
  "Local Rental",
  "Airport Transfer",
  "Outstation",
  "Self Drive",
] as const;

const LEGACY_TRAVEL_TYPE_MAP: Record<string, (typeof TRAVEL_TYPES)[number]> = {
  "Local Trip": "Local Rental",
  "Outstation Trip": "Outstation",
  "Self-Drive": "Self Drive",
  "Wedding or Event": "Round Trip",
  "Group Travel": "Outstation",
};

interface FormValues {
  fullName: string;
  mobileNumber: string;
  email: string;
  vehicleCategory: string;
  preferredVehicle: string;
  travelType: string;
  pickupLocation: string;
  dropLocation: string;
  pickupDate: string;
  pickupTime: string;
  returnDate: string;
  returnTime: string;
  passengers: string;
  additionalRequirements: string;
  honeypot: string;
}

export interface BookingEnquiryFormProps {
  defaultCategory?: string;
  defaultVehicle?: string;
  defaultTravelType?: string;
  formLocation?: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

function sanitizeInput(value: string): string {
  return value
    .replace(/[<>]/g, "")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .trim();
}

function normalizeIndianMobile(input: string): string | null {
  const digits = input.replace(/[^\d]/g, "");
  if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) {
    return digits;
  }
  if (digits.length === 11 && digits.startsWith("0") && /^[6-9]\d{9}$/.test(digits.slice(1))) {
    return digits.slice(1);
  }
  if (digits.length === 12 && digits.startsWith("91") && /^[6-9]\d{9}$/.test(digits.slice(2))) {
    return digits.slice(2);
  }
  return null;
}

function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function resolveTravelType(raw: string): string {
  if ((TRAVEL_TYPES as readonly string[]).includes(raw)) return raw;
  return LEGACY_TRAVEL_TYPE_MAP[raw] || "";
}

export function BookingEnquiryForm(props: BookingEnquiryFormProps) {
  const searchParams = useSearchParams();
  const paramsKey = searchParams.toString();

  return <BookingEnquiryFormInner key={paramsKey} {...props} />;
}

function BookingEnquiryFormInner({
  defaultCategory = "",
  defaultVehicle = "",
  defaultTravelType = "",
  formLocation = "booking_form",
}: BookingEnquiryFormProps) {
  const searchParams = useSearchParams();

  const [values, setValues] = useState<FormValues>(() => {
    const paramVehicle = searchParams.get("vehicle") || defaultVehicle;
    const paramCategory = searchParams.get("category") || defaultCategory;
    const paramTravelType = searchParams.get("travelType") || defaultTravelType;
    const paramService = searchParams.get("service") || "";

    return {
      fullName: "",
      mobileNumber: "",
      email: "",
      vehicleCategory: VEHICLE_CATEGORY_OPTIONS.includes(
        paramCategory as (typeof VEHICLE_CATEGORY_OPTIONS)[number]
      )
        ? paramCategory
        : "",
      preferredVehicle: paramVehicle,
      travelType: resolveTravelType(paramTravelType),
      pickupLocation: "",
      dropLocation: "",
      pickupDate: "",
      pickupTime: "",
      returnDate: "",
      returnTime: "",
      passengers: "",
      additionalRequirements: paramService
        ? `Service Enquiry: ${paramService}`
        : "",
      honeypot: "",
    };
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastSubmittedSignature, setLastSubmittedSignature] = useState<string | null>(null);
  const [generatedWhatsAppUrl, setGeneratedWhatsAppUrl] = useState<string | null>(null);
  const [duplicateNotice, setDuplicateNotice] = useState<string | null>(null);
  const hasTrackedStartRef = useRef(false);
  const lastSubmitTimestampRef = useRef<number>(0);

  const requiresReturn =
    values.travelType === "Round Trip" || values.travelType === "Outstation";

  useEffect(() => {
    const handleHeroSelect = (e: Event) => {
      const detail = (e as CustomEvent<{ category?: string; vehicle?: string; travelType?: string }>).detail;
      if (!detail) return;
      setValues((prev) => ({
        ...prev,
        vehicleCategory:
          detail.category &&
          VEHICLE_CATEGORY_OPTIONS.includes(
            detail.category as (typeof VEHICLE_CATEGORY_OPTIONS)[number]
          )
            ? detail.category
            : prev.vehicleCategory,
        preferredVehicle: detail.vehicle || prev.preferredVehicle,
        travelType: detail.travelType
          ? resolveTravelType(detail.travelType) || prev.travelType
          : prev.travelType,
      }));
      setErrors((prev) => ({
        ...prev,
        vehicleCategory: undefined,
        preferredVehicle: undefined,
      }));
    };
    window.addEventListener("starcabs:select-vehicle", handleHeroSelect);
    return () => window.removeEventListener("starcabs:select-vehicle", handleHeroSelect);
  }, []);

  const trackBookingStartOnce = () => {
    if (hasTrackedStartRef.current) return;
    hasTrackedStartRef.current = true;
    trackEvent("booking_start", {
      button_location: formLocation,
      vehicle_type: values.vehicleCategory || undefined,
      vehicle_name: values.preferredVehicle || undefined,
      service_type: values.travelType || undefined,
    });
  };

  const vehicleSuggestions = useMemo(() => {
    if (!values.vehicleCategory)
      return VEHICLES.map((v) =>
        v.seatingCapacity ? `${v.name} (${v.seatingCapacity})` : v.name
      );
    const mapCategory: Record<string, string> = {
      "Sedan Cars": "sedans",
      "SUVs & MPVs": "suvs",
      "Luxury Cars": "luxury",
      "Tempo Travellers": "tempo",
      "Luxury Buses": "buses",
    };
    const catId = mapCategory[values.vehicleCategory];
    if (!catId) return [];
    return VEHICLES.filter((v) => v.categoryId === catId).map((v) =>
      v.seatingCapacity ? `${v.name} (${v.seatingCapacity})` : v.name
    );
  }, [values.vehicleCategory]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    trackBookingStartOnce();
    setValues((prev) => ({ ...prev, [name]: value }));
    setDuplicateNotice(null);
    if (errors[name as keyof FormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const nameClean = sanitizeInput(values.fullName);
    if (!nameClean || nameClean.length < 2) {
      nextErrors.fullName = "Please enter your full name (at least 2 characters).";
    }

    const validMobile = normalizeIndianMobile(values.mobileNumber);
    if (!validMobile) {
      nextErrors.mobileNumber =
        "Enter a valid 10-digit Indian mobile number (e.g. 98665 96584).";
    }

    const emailClean = sanitizeInput(values.email);
    if (emailClean && !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(emailClean)) {
      nextErrors.email = "Enter a valid email address or leave this field blank.";
    }

    if (!values.travelType) {
      nextErrors.travelType = "Please select your trip type.";
    }

    if (!values.vehicleCategory) {
      nextErrors.vehicleCategory = "Please select a vehicle category.";
    }

    const prefClean = sanitizeInput(values.preferredVehicle);
    if (!prefClean) {
      nextErrors.preferredVehicle = "Please specify your preferred vehicle or type.";
    }

    if (sanitizeInput(values.pickupLocation).length < 2) {
      nextErrors.pickupLocation = "Please enter your pickup location.";
    }

    if (sanitizeInput(values.dropLocation).length < 2) {
      nextErrors.dropLocation = "Please enter your drop location.";
    }

    const currentToday = getTodayIsoDate();
    if (!values.pickupDate) {
      nextErrors.pickupDate = "Please select a pickup date.";
    } else if (values.pickupDate < currentToday) {
      nextErrors.pickupDate = "Pickup date cannot be in the past.";
    }

    if (!values.pickupTime) {
      nextErrors.pickupTime = "Please select a pickup time.";
    }

    if (requiresReturn) {
      if (!values.returnDate) {
        nextErrors.returnDate = "Please select a return date.";
      } else if (values.pickupDate && values.returnDate < values.pickupDate) {
        nextErrors.returnDate = "Return date must be on or after the pickup date.";
      }
      if (!values.returnTime) {
        nextErrors.returnTime = "Please select a return time.";
      }
    } else if (values.returnDate && values.pickupDate && values.returnDate < values.pickupDate) {
      nextErrors.returnDate = "Return date must be on or after the pickup date.";
    }

    const passengerCount = Number(values.passengers);
    if (!values.passengers || Number.isNaN(passengerCount) || passengerCount < 1 || passengerCount > 50) {
      nextErrors.passengers = "Enter passenger count between 1 and 50.";
    }

    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (values.honeypot.trim().length > 0) {
      return;
    }

    const now = Date.now();
    if (now - lastSubmitTimestampRef.current < 2000) {
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const errorFieldKeys = Object.keys(validationErrors);
      trackEvent("form_error", {
        button_location: formLocation,
        error_count: errorFieldKeys.length,
        error_fields: errorFieldKeys.join(","),
      });
      const firstErrorField = errorFieldKeys[0];
      const element = document.getElementById(`booking-${firstErrorField}`);
      element?.focus();
      return;
    }

    const normalizedMobile = normalizeIndianMobile(values.mobileNumber)!;
    const emailClean = sanitizeInput(values.email);
    const sanitizedPayload = {
      fullName: sanitizeInput(values.fullName),
      mobileNumber: `+91 ${normalizedMobile}`,
      email: emailClean || "",
      vehicleCategory: sanitizeInput(values.vehicleCategory),
      preferredVehicle: sanitizeInput(values.preferredVehicle),
      travelType: sanitizeInput(values.travelType),
      pickupLocation: sanitizeInput(values.pickupLocation),
      dropLocation: sanitizeInput(values.dropLocation),
      pickupDate: values.pickupDate,
      pickupTime: values.pickupTime,
      returnDate: values.returnDate || "Not applicable",
      returnTime: values.returnTime || "Not applicable",
      passengers: String(Math.floor(Number(values.passengers))),
      additionalRequirements: sanitizeInput(values.additionalRequirements) || "None",
    };

    const signature = JSON.stringify(sanitizedPayload);
    if (lastSubmittedSignature === signature) {
      setDuplicateNotice(
        "This enquiry has already been prepared for WhatsApp. Use the button below if WhatsApp did not open, or modify your trip details to send a new enquiry."
      );
      return;
    }

    lastSubmitTimestampRef.current = now;
    setIsSubmitting(true);

    const returnLine =
      values.returnDate
        ? `• Return Date & Time: ${sanitizedPayload.returnDate}${values.returnTime ? ` at ${sanitizedPayload.returnTime}` : ""}`
        : null;

    const structuredMessage = [
      "Hello Star Cab's, I would like to submit a Booking Enquiry:",
      "",
      `• Trip Type: ${sanitizedPayload.travelType}`,
      `• Customer Name: ${sanitizedPayload.fullName}`,
      `• Mobile Number: ${sanitizedPayload.mobileNumber}`,
      ...(sanitizedPayload.email ? [`• Email: ${sanitizedPayload.email}`] : []),
      `• Vehicle Category: ${sanitizedPayload.vehicleCategory}`,
      `• Preferred Vehicle: ${sanitizedPayload.preferredVehicle}`,
      `• Pickup Location: ${sanitizedPayload.pickupLocation}`,
      `• Drop Location: ${sanitizedPayload.dropLocation}`,
      `• Pickup Date & Time: ${sanitizedPayload.pickupDate} at ${sanitizedPayload.pickupTime}`,
      ...(returnLine ? [returnLine] : []),
      `• Number of Passengers: ${sanitizedPayload.passengers}`,
      `• Additional Requirements: ${sanitizedPayload.additionalRequirements}`,
      "",
      "Please share availability and pricing details. (Subject to availability & confirmation by Star Cab's.)",
    ].join("\n");

    const url = buildWhatsAppUrl(structuredMessage);
    setGeneratedWhatsAppUrl(url);
    setLastSubmittedSignature(signature);

    const enquiryEventId = generateEventId("bfs");
    trackEvent(
      "booking_form_submit",
      {
        event_id: enquiryEventId,
        button_location: formLocation,
        contact_method: "whatsapp",
        lead_type: "whatsapp_enquiry_initiated",
        vehicle_category: sanitizedPayload.vehicleCategory,
        vehicle_type: sanitizedPayload.vehicleCategory,
        vehicle_name: sanitizedPayload.preferredVehicle,
        trip_type: sanitizedPayload.travelType,
        service_type: sanitizedPayload.travelType,
      },
      { dedupeKey: `booking_form_submit:${signature}`, dedupeWindowMs: 60000 }
    );

    trackEvent(
      "whatsapp_click",
      {
        button_location: `${formLocation}_submit`,
        contact_method: "whatsapp",
        lead_type: "whatsapp_enquiry_initiated",
        vehicle_category: sanitizedPayload.vehicleCategory,
        vehicle_type: sanitizedPayload.vehicleCategory,
        vehicle_name: sanitizedPayload.preferredVehicle,
        trip_type: sanitizedPayload.travelType,
        service_type: sanitizedPayload.travelType,
      },
      { dedupeKey: `whatsapp_click:${signature}`, dedupeWindowMs: 60000 }
    );

    window.open(url, "_blank", "noopener,noreferrer");

    setTimeout(() => {
      setIsSubmitting(false);
    }, 1500);
  };

  const inputBase =
    "w-full min-w-0 max-w-full min-h-[48px] rounded-xl border bg-[#202328] px-3.5 sm:px-4 py-3 text-base sm:text-sm text-[#F8FAFC] placeholder:text-[#9CA3AF] transition-colors focus:bg-[#202328] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]";

  const getFieldClass = (field: keyof FormValues) =>
    `${inputBase} ${
      errors[field] ? "border-[#F87171] focus:ring-[#F87171]" : "border-[#353941]"
    }`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[#353941] border-t-4 border-t-[#D4AF37] bg-[#141619] p-5 sm:p-8 lg:p-10 text-[#F8FAFC] shadow-[0_20px_55px_rgba(0,0,0,0.55)]"
      aria-label="Star Cab's Booking Enquiry Form"
    >
      <div className="mb-6 pb-5 border-b border-[#353941]">
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
          Booking Enquiry Form
        </h3>
        <p className="mt-1.5 text-sm sm:text-base font-medium text-[#C1C5CC]">
          Complete your journey details to generate a structured WhatsApp enquiry
          directly to {BUSINESS.name} ({BUSINESS.whatsappDisplay}).
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Trip Type */}
        <div>
          <label
            htmlFor="booking-travelType"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#F8FAFC] mb-2"
          >
            Trip Type <span className="text-[#FCA5A5]">*</span>
          </label>
          <select
            id="booking-travelType"
            name="travelType"
            required
            value={values.travelType}
            onChange={handleChange}
            aria-invalid={Boolean(errors.travelType)}
            aria-describedby={errors.travelType ? "error-travelType" : undefined}
            className={getFieldClass("travelType")}
          >
            <option value="">Select trip type</option>
            {TRAVEL_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.travelType && (
            <p id="error-travelType" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-[#FCA5A5]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.travelType}
            </p>
          )}
        </div>

        {/* Number of Passengers */}
        <div>
          <label
            htmlFor="booking-passengers"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#F8FAFC] mb-2"
          >
            Number of Passengers <span className="text-[#FCA5A5]">*</span>
          </label>
          <input
            id="booking-passengers"
            name="passengers"
            type="number"
            min={1}
            max={50}
            required
            value={values.passengers}
            onChange={handleChange}
            placeholder="e.g. 4"
            aria-invalid={Boolean(errors.passengers)}
            aria-describedby={errors.passengers ? "error-passengers" : undefined}
            className={getFieldClass("passengers")}
          />
          {errors.passengers && (
            <p id="error-passengers" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-[#FCA5A5]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.passengers}
            </p>
          )}
        </div>

        {/* Vehicle Category */}
        <div>
          <label
            htmlFor="booking-vehicleCategory"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#F8FAFC] mb-2"
          >
            Vehicle Category <span className="text-[#FCA5A5]">*</span>
          </label>
          <select
            id="booking-vehicleCategory"
            name="vehicleCategory"
            required
            value={values.vehicleCategory}
            onChange={handleChange}
            aria-invalid={Boolean(errors.vehicleCategory)}
            aria-describedby={
              errors.vehicleCategory ? "error-vehicleCategory" : undefined
            }
            className={getFieldClass("vehicleCategory")}
          >
            <option value="">Select category</option>
            {VEHICLE_CATEGORY_OPTIONS.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.vehicleCategory && (
            <p id="error-vehicleCategory" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-[#FCA5A5]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.vehicleCategory}
            </p>
          )}
        </div>

        {/* Preferred Vehicle */}
        <div>
          <label
            htmlFor="booking-preferredVehicle"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#F8FAFC] mb-2"
          >
            Preferred Vehicle <span className="text-[#FCA5A5]">*</span>
          </label>
          <input
            id="booking-preferredVehicle"
            name="preferredVehicle"
            type="text"
            list="vehicle-suggestions"
            required
            maxLength={80}
            value={values.preferredVehicle}
            onChange={handleChange}
            placeholder="e.g. Toyota Innova Crysta (7+1), BMW, 40 Seater"
            aria-invalid={Boolean(errors.preferredVehicle)}
            aria-describedby={
              errors.preferredVehicle ? "error-preferredVehicle" : undefined
            }
            className={getFieldClass("preferredVehicle")}
          />
          <datalist id="vehicle-suggestions">
            {vehicleSuggestions.map((s) => (
              <option key={s} value={s} />
            ))}
          </datalist>
          {errors.preferredVehicle && (
            <p id="error-preferredVehicle" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-[#FCA5A5]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.preferredVehicle}
            </p>
          )}
        </div>

        {/* Pickup Location */}
        <div>
          <label
            htmlFor="booking-pickupLocation"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#F8FAFC] mb-2"
          >
            Pickup Location <span className="text-[#FCA5A5]">*</span>
          </label>
          <input
            id="booking-pickupLocation"
            name="pickupLocation"
            type="text"
            required
            maxLength={120}
            value={values.pickupLocation}
            onChange={handleChange}
            placeholder="e.g. Alwal, Secunderabad"
            aria-invalid={Boolean(errors.pickupLocation)}
            aria-describedby={
              errors.pickupLocation ? "error-pickupLocation" : undefined
            }
            className={getFieldClass("pickupLocation")}
          />
          {errors.pickupLocation && (
            <p id="error-pickupLocation" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-[#FCA5A5]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.pickupLocation}
            </p>
          )}
        </div>

        {/* Drop Location */}
        <div>
          <label
            htmlFor="booking-dropLocation"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#F8FAFC] mb-2"
          >
            Drop Location <span className="text-[#FCA5A5]">*</span>
          </label>
          <input
            id="booking-dropLocation"
            name="dropLocation"
            type="text"
            required
            maxLength={120}
            value={values.dropLocation}
            onChange={handleChange}
            placeholder="e.g. RGIA Airport / Warangal"
            aria-invalid={Boolean(errors.dropLocation)}
            aria-describedby={
              errors.dropLocation ? "error-dropLocation" : undefined
            }
            className={getFieldClass("dropLocation")}
          />
          {errors.dropLocation && (
            <p id="error-dropLocation" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-[#FCA5A5]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.dropLocation}
            </p>
          )}
        </div>

        {/* Pickup Date */}
        <div className="min-w-0">
          <label
            htmlFor="booking-pickupDate"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#F8FAFC] mb-2"
          >
            Pickup Date <span className="text-[#FCA5A5]">*</span>
          </label>
          <input
            id="booking-pickupDate"
            name="pickupDate"
            type="date"
            required
            value={values.pickupDate}
            onChange={handleChange}
            aria-invalid={Boolean(errors.pickupDate)}
            aria-describedby={errors.pickupDate ? "error-pickupDate" : undefined}
            className={getFieldClass("pickupDate")}
          />
          {errors.pickupDate && (
            <p id="error-pickupDate" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-[#FCA5A5]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.pickupDate}
            </p>
          )}
        </div>

        {/* Pickup Time */}
        <div className="min-w-0">
          <label
            htmlFor="booking-pickupTime"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#F8FAFC] mb-2"
          >
            Pickup Time <span className="text-[#FCA5A5]">*</span>
          </label>
          <input
            id="booking-pickupTime"
            name="pickupTime"
            type="time"
            required
            value={values.pickupTime}
            onChange={handleChange}
            aria-invalid={Boolean(errors.pickupTime)}
            aria-describedby={errors.pickupTime ? "error-pickupTime" : undefined}
            className={getFieldClass("pickupTime")}
          />
          {errors.pickupTime && (
            <p id="error-pickupTime" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-[#FCA5A5]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.pickupTime}
            </p>
          )}
        </div>

        {/* Conditional Return Date & Return Time */}
        {requiresReturn && (
          <>
            <div className="min-w-0">
              <label
                htmlFor="booking-returnDate"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#F8FAFC] mb-2"
              >
                Return Date <span className="text-[#FCA5A5]">*</span>
              </label>
              <input
                id="booking-returnDate"
                name="returnDate"
                type="date"
                min={values.pickupDate || undefined}
                required={requiresReturn}
                value={values.returnDate}
                onChange={handleChange}
                aria-invalid={Boolean(errors.returnDate)}
                aria-describedby={errors.returnDate ? "error-returnDate" : undefined}
                className={getFieldClass("returnDate")}
              />
              {errors.returnDate && (
                <p id="error-returnDate" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-[#FCA5A5]">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {errors.returnDate}
                </p>
              )}
            </div>

            <div className="min-w-0">
              <label
                htmlFor="booking-returnTime"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#F8FAFC] mb-2"
              >
                Return Time <span className="text-[#FCA5A5]">*</span>
              </label>
              <input
                id="booking-returnTime"
                name="returnTime"
                type="time"
                required={requiresReturn}
                value={values.returnTime}
                onChange={handleChange}
                aria-invalid={Boolean(errors.returnTime)}
                aria-describedby={errors.returnTime ? "error-returnTime" : undefined}
                className={getFieldClass("returnTime")}
              />
              {errors.returnTime && (
                <p id="error-returnTime" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-[#FCA5A5]">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {errors.returnTime}
                </p>
              )}
            </div>
          </>
        )}

        {/* Full Name */}
        <div>
          <label
            htmlFor="booking-fullName"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#F8FAFC] mb-2"
          >
            Customer Name <span className="text-[#FCA5A5]">*</span>
          </label>
          <input
            id="booking-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            maxLength={80}
            value={values.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "error-fullName" : undefined}
            className={getFieldClass("fullName")}
          />
          {errors.fullName && (
            <p id="error-fullName" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-[#FCA5A5]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Mobile Number */}
        <div>
          <label
            htmlFor="booking-mobileNumber"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#F8FAFC] mb-2"
          >
            Mobile Number <span className="text-[#FCA5A5]">*</span>
          </label>
          <input
            id="booking-mobileNumber"
            name="mobileNumber"
            type="tel"
            autoComplete="tel"
            required
            maxLength={16}
            value={values.mobileNumber}
            onChange={handleChange}
            placeholder="+91 98XXX XXXXX"
            aria-invalid={Boolean(errors.mobileNumber)}
            aria-describedby={errors.mobileNumber ? "error-mobileNumber" : undefined}
            className={getFieldClass("mobileNumber")}
          />
          {errors.mobileNumber && (
            <p id="error-mobileNumber" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-[#FCA5A5]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.mobileNumber}
            </p>
          )}
        </div>

        {/* Optional Email */}
        <div className="sm:col-span-2">
          <label
            htmlFor="booking-email"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#F8FAFC] mb-2"
          >
            Email Address <span className="text-[#737780] font-normal">(Optional)</span>
          </label>
          <input
            id="booking-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={120}
            value={values.email}
            onChange={handleChange}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "error-email" : undefined}
            className={getFieldClass("email")}
          />
          {errors.email && (
            <p id="error-email" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-[#FCA5A5]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.email}
            </p>
          )}
        </div>

        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="booking-honeypot">Leave this field blank</label>
          <input
            id="booking-honeypot"
            name="honeypot"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.honeypot}
            onChange={handleChange}
          />
        </div>

        {/* Additional Requirements */}
        <div className="sm:col-span-2">
          <label
            htmlFor="booking-additionalRequirements"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#F8FAFC] mb-2"
          >
            Additional Requirements
          </label>
          <textarea
            id="booking-additionalRequirements"
            name="additionalRequirements"
            rows={3}
            maxLength={400}
            value={values.additionalRequirements}
            onChange={handleChange}
            placeholder="Itinerary notes, event timing, multiple stops, or special requests..."
            className={getFieldClass("additionalRequirements")}
          />
        </div>
      </div>

      {/* Availability Disclaimer */}
      <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#353941] bg-[#202328] p-4">
        <ShieldCheck
          className="h-5 w-5 text-[#D4AF37] shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <p className="text-xs leading-relaxed text-[#C1C5CC]">
          All bookings are subject to vehicle availability and direct
          confirmation by {BUSINESS.name}. Submitting this form opens a
          pre-filled WhatsApp enquiry to {BUSINESS.whatsappDisplay} and does not
          constitute an automated booking confirmation.
        </p>
      </div>

      {duplicateNotice && (
        <div
          role="status"
          className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-900"
        >
          {duplicateNotice}
        </div>
      )}

      {generatedWhatsAppUrl && (
        <div
          role="status"
          className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-950"
        >
          <span>
            Your structured WhatsApp enquiry is ready. If WhatsApp did not launch
            automatically, open it below:
          </span>
          <a
            href={generatedWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("whatsapp_click", {
                button_location: `${formLocation}_fallback`,
                contact_method: "whatsapp",
                lead_type: "whatsapp_enquiry_initiated",
                vehicle_category: values.vehicleCategory || undefined,
                vehicle_type: values.vehicleCategory || undefined,
                vehicle_name: values.preferredVehicle || undefined,
                trip_type: values.travelType || undefined,
                service_type: values.travelType || undefined,
              })
            }
            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-4 py-2 font-semibold text-white hover:bg-emerald-800 shrink-0"
          >
            <span>Open WhatsApp Enquiry</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      )}

      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-gold-shine inline-flex flex-1 min-h-[52px] items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-bold text-[#08090B] disabled:opacity-60 cursor-pointer"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          <span>
            {isSubmitting
              ? "Preparing WhatsApp Quote..."
              : "Get Quote on WhatsApp"}
          </span>
        </button>

        <a
          href={BUSINESS.phoneHref}
          onClick={() =>
            trackEvent("phone_click", {
              button_location: formLocation,
              contact_method: "phone",
              lead_type: "phone_call_initiated",
            })
          }
          className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border-2 border-[#D4AF37]/60 bg-[#202328] px-6 py-3.5 text-base font-bold text-[#F8FAFC] hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#08090B] transition-colors"
        >
          <Phone className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
          <span>Call {BUSINESS.phoneDisplay}</span>
        </a>
      </div>
    </form>
  );
}
