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

  const hasDarkHero = true;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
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

  const isTransparent = hasDarkHero && !scrolled;

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isTransparent
            ? "bg-gradient-to-b from-[#0B0D10]/85 via-[#0B0D10]/45 to-transparent text-white"
            : "glass-dark border-b border-white/10 text-white shadow-lg shadow-black/15"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A] rounded-xl shrink-0"
            aria-label="Star Cab's Home"
          >
            <div className="relative h-11 w-[74px] sm:h-12 sm:w-[82px] overflow-hidden rounded-xl border border-[#C9A86A]/45 bg-black shadow-sm transition-transform duration-300 group-hover:scale-[1.03]">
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
              <span className="font-heading text-base xl:text-lg font-semibold tracking-tight text-white leading-tight">
                Star Cab&apos;s
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#C9A86A]">
                Est. 2016 · Hyderabad
              </span>
            </div>
          </Link>

          {/* Desktop Single-Line Navigation */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center lg:gap-4 xl:gap-7"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-2 text-[13px] xl:text-sm font-medium tracking-wide transition-colors duration-200 whitespace-nowrap ${
                    active
                      ? "text-[#C9A86A]"
                      : "text-white/85 hover:text-white"
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C9A86A]"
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
                trackEvent("click_call", {
                  button_location: "navbar_desktop",
                  contact_method: "phone",
                  lead_type: "phone_call_initiated",
                })
              }
              className="flex items-center gap-2 rounded-full border border-white/15 xl:border-0 px-3 py-2 xl:p-0 text-sm font-medium text-white/90 transition-colors hover:border-[#C9A86A] hover:text-[#C9A86A] whitespace-nowrap"
              aria-label={`Call Star Cab's at ${BUSINESS.phoneDisplay}`}
              title={`Call ${BUSINESS.phoneDisplay}`}
            >
              <Phone className="h-4 w-4 text-[#C9A86A]" aria-hidden="true" />
              <span className="hidden xl:inline">{BUSINESS.phoneDisplay}</span>
            </a>

            <MagneticButton>
              <Link
                href="/contact#booking"
                className="inline-flex items-center justify-center rounded-full bg-[#C9A86A] px-4 xl:px-5 py-2.5 text-[13px] xl:text-sm font-semibold text-[#0B0D10] transition-all duration-300 hover:bg-[#DEC28B] hover:shadow-[0_6px_24px_rgba(201,168,106,0.3)] whitespace-nowrap"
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
                trackEvent("click_call", {
                  button_location: "navbar_mobile",
                  contact_method: "phone",
                  lead_type: "phone_call_initiated",
                })
              }
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#C9A86A] transition-colors hover:bg-white/10"
              aria-label={`Call ${BUSINESS.phoneDisplay}`}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setOpenForPath(mobileOpen ? null : pathname)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10"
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

      {/* Mobile Animated Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#0B0D10]/95 backdrop-blur-xl lg:hidden pt-24 pb-28 px-6 overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
              {NAV_LINKS.map((link, idx) => {
                const active = isActive(link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpenForPath(null)}
                      className={`flex items-center justify-between border-b border-white/10 py-4 text-xl font-medium ${
                        active ? "text-[#C9A86A]" : "text-white"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronRight
                        className={`h-5 w-5 ${
                          active ? "text-[#C9A86A]" : "text-white/40"
                        }`}
                        aria-hidden="true"
                      />
                    </Link>
                  </motion.div>
                );
              })}

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A86A] mb-3">
                  Fleet Categories
                </p>
                <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-2">
                  {FLEET_SUBLINKS.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      onClick={() => setOpenForPath(null)}
                      className="rounded-lg border border-white/10 bg-[#171A20] px-3 py-2.5 text-sm text-white/85 hover:border-[#C9A86A]/50 hover:text-[#C9A86A]"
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
                  className="rounded-xl border border-white/15 py-3 text-center text-sm font-medium text-white"
                >
                  Vehicle Gallery
                </Link>
                <Link
                  href="/contact#booking"
                  onClick={() => setOpenForPath(null)}
                  className="rounded-xl bg-[#C9A86A] py-3.5 text-center text-sm font-semibold text-[#0B0D10]"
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
