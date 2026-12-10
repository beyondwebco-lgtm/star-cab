"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Shield, SlidersHorizontal, X } from "lucide-react";
import {
  applyConsentUpdate,
  readStoredConsent,
  type ConsentStatus,
} from "@/lib/consent";

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [analyticsConsent, setAnalyticsConsent] = useState<ConsentStatus>("granted");
  const [adConsent, setAdConsent] = useState<ConsentStatus>("granted");

  useEffect(() => {
    const existing = readStoredConsent();
    if (!existing) {
      const timer = setTimeout(() => setVisible(true), 600);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const handleOpen = () => {
      const existing = readStoredConsent();
      if (existing) {
        setAnalyticsConsent(existing.analytics_storage);
        setAdConsent(existing.ad_storage);
      }
      setShowPrefs(true);
      setVisible(true);
    };
    window.addEventListener("starcabs:open-consent", handleOpen);
    return () => window.removeEventListener("starcabs:open-consent", handleOpen);
  }, []);

  if (!visible) return null;

  const handleAcceptAll = () => {
    applyConsentUpdate({
      analytics_storage: "granted",
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted",
    });
    setVisible(false);
    setShowPrefs(false);
  };

  const handleEssentialOnly = () => {
    applyConsentUpdate({
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    setVisible(false);
    setShowPrefs(false);
  };

  const handleSaveCustom = () => {
    applyConsentUpdate({
      analytics_storage: analyticsConsent,
      ad_storage: adConsent,
      ad_user_data: adConsent,
      ad_personalization: adConsent,
    });
    setVisible(false);
    setShowPrefs(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Cookie and Analytics Consent"
      className="fixed bottom-16 md:bottom-4 left-4 right-4 md:left-auto md:right-5 md:max-w-md z-50 rounded-2xl border border-[#E6DEC8] bg-white/95 p-5 text-[#252525] shadow-[0_20px_50px_rgba(32,33,36,0.14)] backdrop-blur-xl"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C5A059]">
          <Shield className="h-4 w-4" aria-hidden="true" />
          <span>Privacy &amp; Analytics</span>
        </div>
        <button
          type="button"
          onClick={handleEssentialOnly}
          aria-label="Dismiss and use essential cookies only"
          className="rounded-full p-1 text-[#5F6368] hover:bg-[#FAF8F3] hover:text-[#252525]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <p className="mt-2.5 text-xs leading-relaxed text-[#5F6368]">
        We use cookies and analytics to measure website performance and
        advertising effectiveness. Your personal booking details are never sent
        to analytics. Read our{" "}
        <Link
          href="/privacy-policy"
          className="font-medium text-[#252525] underline decoration-[#C5A059] hover:text-[#C5A059]"
        >
          Privacy Policy
        </Link>
        .
      </p>

      {showPrefs && (
        <div className="mt-4 space-y-2.5 rounded-xl border border-[#E6DEC8] bg-[#FAF8F3] p-3.5 text-xs">
          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <span>
              <strong className="block text-[#252525]">Analytics Storage</strong>
              <span className="text-[#5F6368]">Helps us improve fleet pages and navigation.</span>
            </span>
            <input
              type="checkbox"
              checked={analyticsConsent === "granted"}
              onChange={(e) =>
                setAnalyticsConsent(e.target.checked ? "granted" : "denied")
              }
              className="h-4 w-4 accent-[#C5A059]"
            />
          </label>
          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <span>
              <strong className="block text-[#252525]">Advertising Measurement</strong>
              <span className="text-[#5F6368]">Measures Google Ads campaign enquiries.</span>
            </span>
            <input
              type="checkbox"
              checked={adConsent === "granted"}
              onChange={(e) =>
                setAdConsent(e.target.checked ? "granted" : "denied")
              }
              className="h-4 w-4 accent-[#C5A059]"
            />
          </label>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleAcceptAll}
          className="flex-1 rounded-full bg-[#C5A059] px-4 py-2 text-xs font-semibold text-[#252525] hover:bg-[#9C7836] hover:text-white transition-colors"
        >
          Accept All
        </button>
        <button
          type="button"
          onClick={handleEssentialOnly}
          className="rounded-full border border-[#E6DEC8] bg-[#FAF8F3] px-3.5 py-2 text-xs font-medium text-[#252525] hover:border-[#252525] transition-colors"
        >
          Essential Only
        </button>
        {showPrefs ? (
          <button
            type="button"
            onClick={handleSaveCustom}
            className="rounded-full border border-[#C5A059] px-3.5 py-2 text-xs font-semibold text-[#C5A059] hover:bg-[#C5A059]/10 transition-colors"
          >
            Save
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setShowPrefs(true)}
            aria-label="Customize privacy preferences"
            className="inline-flex items-center gap-1 rounded-full border border-[#E6DEC8] px-3 py-2 text-xs text-[#5F6368] hover:text-[#252525] transition-colors"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Prefs</span>
          </button>
        )}
      </div>
    </div>
  );
}
