"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X, ChevronRight } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { trackEvent } from "@/lib/analytics";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Fleet", href: "/fleet" },
  { label: "Services", href: "/services" },
  { label: "Self-Drive", href: "/self-drive" },
  { label: "Contact", href: "/contact" },
];

const FLEET_SUBLINKS = [
  { label: "All Vehicles", href: "/fleet" },
  { label: "Sedan Cars", href: "/fleet/sedans" },
  { label: "SUVs & MPVs", href: "/fleet/suvs" },
  { label: "Luxury Cars", href: "/fleet/luxury-cars" },
  { label: "Tempo Travellers", href: "/fleet/tempo-travellers" },
  { label: "Luxury Buses", href: "/fleet/buses" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-b border-[#E6DEC8] text-[#252525] transition-shadow duration-300 ${
          scrolled ? "shadow-[0_4px_24px_rgba(32,33,36,0.06)]" : ""
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-xl shrink-0"
            aria-label="Star Cab's Home"
          >
            <div className="relative h-11 w-[74px] sm:h-12 sm:w-[82px] overflow-hidden rounded-xl border border-[#E6DEC8] bg-[#FAF8F3] shadow-xs transition-transform duration-300 group-hover:scale-[1.03]">
              <Image
                src="/images/logo.webp"
                alt="Star Cab's — Anywhere... Anytime..."
                fill
                priority
                sizes="96px"
                className="object-cover object-[50%_47%]"
              />
            </div>
            <div className="hidden min-[420px]:flex lg:hidden xl:flex flex-col">
              <span className="font-heading text-base xl:text-lg font-semibold tracking-tight text-[#252525] leading-tight">
                Star Cab&apos;s
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9C7836]">
                Est. 2016 · Hyderabad
              </span>
            </div>
          </Link>

          {/* Desktop Single-Line Navigation */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center lg:gap-5 xl:gap-7"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-2 text-[13px] xl:text-sm font-medium tracking-wide transition-colors duration-200 whitespace-nowrap ${
                    active
                      ? "text-[#252525] font-semibold"
                      : "text-[#5F6368] hover:text-[#252525]"
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C5A059]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions: Click-to-call + Book Now */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-4">
            <a
              href={BUSINESS.phoneHref}
              onClick={() =>
                trackEvent("phone_click", {
                  button_location: "navbar_desktop",
                  contact_method: "phone",
                  lead_type: "phone_call_initiated",
                })
              }
              className="flex items-center gap-2 rounded-full border border-[#E6DEC8] xl:border-0 px-3 py-2 xl:p-0 text-sm font-medium text-[#252525] transition-colors hover:border-[#C5A059] hover:text-[#C5A059] whitespace-nowrap"
              aria-label={`Call Star Cab's at ${BUSINESS.phoneDisplay}`}
              title={`Call ${BUSINESS.phoneDisplay}`}
            >
              <Phone className="h-4 w-4 text-[#C5A059]" aria-hidden="true" />
              <span className="hidden xl:inline">{BUSINESS.phoneDisplay}</span>
            </a>

            <MagneticButton>
              <Link
                href="/#quick-booking"
                onClick={() =>
                  trackEvent("book_now_click", {
                    button_location: "navbar_desktop",
                  })
                }
                className="inline-flex items-center justify-center rounded-full bg-[#C5A059] px-5 xl:px-6 py-2.5 text-[13px] xl:text-sm font-semibold text-[#252525] transition-all duration-300 hover:bg-[#9C7836] hover:text-white shadow-xs whitespace-nowrap"
              >
                Book Now
              </Link>
            </MagneticButton>
          </div>

          {/* Mobile Call + Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={BUSINESS.phoneHref}
              onClick={() =>
                trackEvent("phone_click", {
                  button_location: "navbar_mobile",
                  contact_method: "phone",
                  lead_type: "phone_call_initiated",
                })
              }
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E6DEC8] bg-[#FAF8F3] text-[#C5A059] transition-colors hover:border-[#C5A059]"
              aria-label={`Call ${BUSINESS.phoneDisplay}`}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setOpenForPath(mobileOpen ? null : pathname)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E6DEC8] bg-[#FAF8F3] text-[#252525] transition-colors hover:border-[#C5A059]"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Animated White Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 bg-white/98 backdrop-blur-xl lg:hidden pt-24 pb-28 px-6 overflow-y-auto text-[#252525]"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link, idx) => {
                const active = isActive(link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpenForPath(null)}
                      className={`flex items-center justify-between border-b border-[#E6DEC8] py-4 text-lg font-medium ${
                        active ? "text-[#C5A059] font-semibold" : "text-[#252525]"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronRight
                        className={`h-5 w-5 ${
                          active ? "text-[#C5A059]" : "text-[#9AA0A6]"
                        }`}
                        aria-hidden="true"
                      />
                    </Link>
                  </motion.div>
                );
              })}

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059] mb-3">
                  Fleet Categories
                </p>
                <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-2">
                  {FLEET_SUBLINKS.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      onClick={() => setOpenForPath(null)}
                      className="rounded-xl border border-[#E6DEC8] bg-[#FAF8F3] px-3.5 py-2.5 text-sm font-medium text-[#252525] hover:border-[#C5A059] hover:text-[#C5A059] transition-colors"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <Link
                  href="/gallery"
                  onClick={() => setOpenForPath(null)}
                  className="rounded-xl border border-[#E6DEC8] bg-[#FAF8F3] py-3 text-center text-sm font-medium text-[#252525]"
                >
                  Vehicle Gallery
                </Link>
                <Link
                  href="/#quick-booking"
                  onClick={() => {
                    trackEvent("book_now_click", {
                      button_location: "navbar_mobile",
                    });
                    setOpenForPath(null);
                  }}
                  className="rounded-xl bg-[#C5A059] py-3.5 text-center text-sm font-semibold text-[#252525]"
                >
                  Book Your Ride
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
