"use client";

import React from "react";
import Link, { type LinkProps } from "next/link";
import { trackEvent, type AnalyticsEventName, type AnalyticsEventParams } from "@/lib/analytics";

interface TrackedAnchorProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  eventName: AnalyticsEventName;
  eventParams?: AnalyticsEventParams;
}

export function TrackedAnchor({
  eventName,
  eventParams,
  onClick,
  children,
  ...rest
}: TrackedAnchorProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    trackEvent(eventName, eventParams);
    onClick?.(e);
  };

  return (
    <a {...rest} onClick={handleClick}>
      {children}
    </a>
  );
}

interface TrackedLinkProps extends LinkProps {
  eventName: AnalyticsEventName;
  eventParams?: AnalyticsEventParams;
  className?: string;
  "aria-label"?: string;
  children: React.ReactNode;
}

export function TrackedLink({
  eventName,
  eventParams,
  onClick,
  children,
  ...rest
}: TrackedLinkProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    trackEvent(eventName, eventParams);
    onClick?.(e);
  };

  return (
    <Link {...rest} onClick={handleClick}>
      {children}
    </Link>
  );
}

export function ConsentPreferencesButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent("starcabs:open-consent"));
        }
      }}
      className={className}
    >
      Privacy Choices
    </button>
  );
}
