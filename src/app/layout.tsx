import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import { FloatingContactButtons } from "@/components/layout/FloatingContactButtons";
import { JsonLd } from "@/components/seo/JsonLd";
import { getLocalBusinessJsonLd, getServicesJsonLd } from "@/lib/seo";
import { BUSINESS } from "@/data/business";
import {
  GoogleTagManagerHead,
  GoogleTagManagerNoScript,
} from "@/components/analytics/GoogleTagManager";
import { ConsentBanner } from "@/components/analytics/ConsentBanner";

const inter = localFont({
  src: "../fonts/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const manrope = localFont({
  src: "../fonts/manrope-latin-wght-normal.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
});

const playfair = localFont({
  src: [
    {
      path: "../fonts/playfair-display-latin-wght-normal.woff2",
      weight: "400 900",
      style: "normal",
    },
    {
      path: "../fonts/playfair-display-latin-wght-italic.woff2",
      weight: "400 900",
      style: "italic",
    },
  ],
  variable: "--font-playfair",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#08090B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  ...(BUSINESS.siteUrl ? { metadataBase: new URL(BUSINESS.siteUrl) } : {}),
  title: {
    default: "Star Cab's | Premium Car Rentals, Luxury Travel & Buses in Alwal, Hyderabad",
    template: "%s | Star Cab's Hyderabad",
  },
  description:
    "Star Cab's — Established in 2016 in Alwal, Hyderabad. Book sedans, SUVs, luxury cars (BMW, Audi, Jaguar, Mercedes-Benz, Bentley), self-drive cars, Tempo Travellers, and 50-seater luxury buses across Telangana.",
  keywords: [
    "Car rentals in Alwal",
    "Car rentals in Hyderabad",
    "Luxury car rentals Hyderabad",
    "Self-drive cars in Alwal",
    "Self-drive car rentals Hyderabad",
    "Luxury bus rentals Hyderabad",
    "Tempo Traveller rentals Secunderabad",
    "Wedding car rentals Hyderabad",
    "50-seater bus rentals Hyderabad",
    "Star Cab's Alwal",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Star Cab's",
    title: "Star Cab's — Every Journey. A Class Apart.",
    description:
      "Premium car rentals, self-drive cars, luxury chauffeur vehicles, Tempo Travellers, and 50-seater buses in Alwal, Secunderabad, and Hyderabad.",
    images: [
      {
        url: "/images/hero-1.jpg",
        width: 1200,
        height: 675,
        alt: "Star Cab's Luxury & Executive Fleet in Hyderabad",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim()
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GSC_VERIFICATION.trim(),
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} ${playfair.variable}`}
    >
      <body className="min-h-screen bg-[#08090B] text-[#F8FAFC] antialiased flex flex-col">
        <GoogleTagManagerNoScript />
        <GoogleTagManagerHead />
        <JsonLd data={[getLocalBusinessJsonLd(), getServicesJsonLd()]} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-[#D4AF37] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#08090B]"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileBottomBar />
        <FloatingContactButtons />
        <ConsentBanner />
      </body>
    </html>
  );
}
