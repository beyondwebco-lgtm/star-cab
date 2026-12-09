export const BUSINESS = {
  name: "Star Cab's",
  legalName: "Star Cab's",
  tagline: "Star Cab's — Your Journey, Our Commitment.",
  founder: "K. Srikanth Goud",
  establishedDate: "6th August 2016",
  establishedYear: 2016,
  experienceYears: 10,
  experienceLabel: "10+ Years",
  locationShort: "Alwal, Hyderabad, Telangana",
  address:
    "Plot No. 25, Banjara Village Colony, Risalabazar, Secunderabad – 500010, Telangana.",
  phoneDisplay: "+91 70139 62181",
  phoneHref: "tel:+917013962181",
  whatsappDisplay: "+91 98665 96584",
  whatsappDigits: "919866596584",
  whatsappBaseUrl: "https://wa.me/919866596584",
  category: "Car Rentals, Luxury Travel, Bus Rentals and Self-Drive Cars",
  fleetCapacity: "5-seater cars to 50-seater buses",
  mapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=Plot+No.+25+Banjara+Village+Colony+Risalabazar+Secunderabad+500010+Telangana",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Plot+No.+25,+Banjara+Village+Colony,+Risalabazar,+Secunderabad+500010,+Telangana&output=embed",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "",
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `${BUSINESS.whatsappBaseUrl}?text=${encoded}`;
}
