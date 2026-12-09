export const CANONICAL_ORIGIN = "https://star-cabs.com";

export const SECONDARY_DOMAINS = [
  "www.star-cabs.com",
  "star-cabs.org",
  "www.star-cabs.org",
  "star-cabs.online",
  "www.star-cabs.online",
] as const;

function resolveSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!envUrl) return CANONICAL_ORIGIN;
  return envUrl.replace(/\/+$/, "");
}

export const BUSINESS = {
  name: "Star Cab's",
  alternateName: "Star Cabs",
  legalName: "Star Cab's",
  tagline: "Star Cab's — Your Journey, Our Commitment.",
  founder: "K. Srikanth Goud",
  establishedDate: "6th August 2016",
  establishedYear: 2016,
  experienceYears: 10,
  experienceLabel: "10+ Years",
  locationShort: "Alwal / Bolarum, Secunderabad, Hyderabad, Telangana",
  address:
    "Plot No. 25, Banjara Village Colony, Risalabazar, Secunderabad – 500010, Telangana.",
  // Primary & secondary contact numbers
  primaryPhoneDisplay: "+91 98665 96584",
  primaryPhoneHref: "tel:+919866596584",
  secondaryPhoneDisplay: "+91 70139 62181",
  secondaryPhoneHref: "tel:+917013962181",
  // Preserved aliases for existing components
  phoneDisplay: "+91 98665 96584",
  phoneHref: "tel:+919866596584",
  whatsappDisplay: "+91 98665 96584",
  whatsappDigits: "919866596584",
  whatsappBaseUrl: "https://wa.me/919866596584",
  category: "Car Rentals, Luxury Travel, Bus Rentals and Self-Drive Cars",
  fleetCapacity: "5-seater cars to 50-seater buses",
  googlePlaceId: "ChIJOcjSs6qFyzsRWDi-nh5Ml4g",
  mapsQueryUrl: "https://maps.google.com/maps?cid=9842419205037504600",
  googleReviewUrl:
    "https://search.google.com/local/writereview?placeid=ChIJOcjSs6qFyzsRWDi-nh5Ml4g",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Plot+No.+25,+Banjara+Village+Colony,+Risalabazar,+Secunderabad+500010,+Telangana&output=embed",
  siteUrl: resolveSiteUrl(),
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `${BUSINESS.whatsappBaseUrl}?text=${encoded}`;
}
