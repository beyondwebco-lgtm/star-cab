export type FleetCategoryId =
  | "all"
  | "sedans"
  | "suvs"
  | "luxury"
  | "tempo"
  | "buses"
  | "self-drive";

export interface Vehicle {
  id: string;
  name: string;
  categoryId: Exclude<FleetCategoryId, "all" | "self-drive">;
  categoryLabel: string;
  seatingCapacity?: string;
  image: string;
  imageAlt: string;
  imageFit?: "cover" | "contain";
  imageBgClass?: string;
  imagePositionClass?: string;
  summary: string;
  isLuxury?: boolean;
  highlightTag?: string;
}

export interface FleetCategoryMeta {
  id: FleetCategoryId;
  label: string;
  route?: string;
  description: string;
}

export const FLEET_CATEGORIES: FleetCategoryMeta[] = [
  {
    id: "all",
    label: "All Vehicles",
    route: "/fleet",
    description:
      "Explore our complete fleet from 5-seater executive sedans to 50-seater luxury coaches.",
  },
  {
    id: "sedans",
    label: "Sedan Cars",
    route: "/fleet/sedans",
    description:
      "Comfortable, fuel-efficient sedans suited for daily commutes, airport transfers, and city travel.",
  },
  {
    id: "suvs",
    label: "SUVs & MPVs",
    route: "/fleet/suvs",
    description:
      "Spacious family and executive utility vehicles built for highway cruising and outstation comfort.",
  },
  {
    id: "luxury",
    label: "Luxury Cars",
    route: "/fleet/luxury-cars",
    description:
      "Prestige marques for weddings, VIP delegations, corporate executives, and milestone occasions.",
  },
  {
    id: "tempo",
    label: "Tempo Travellers",
    route: "/fleet/tempo-travellers",
    description:
      "12+1 and 16+1 seater group travellers ideal for family outings, pilgrimages, and team travel.",
  },
  {
    id: "buses",
    label: "Luxury Buses",
    route: "/fleet/buses",
    description:
      "21+1 to 50-seater coaches engineered for weddings, educational tours, and large group journeys.",
  },
  {
    id: "self-drive",
    label: "Self-Drive Cars",
    route: "/self-drive",
    description:
      "Travel on your own schedule. Confirm vehicle eligibility, documents, and terms directly with Star Cab's.",
  },
];

export const VEHICLES: Vehicle[] = [
  // Sedan Cars
  {
    id: "maruti-swift-dzire",
    name: "Maruti Suzuki Swift Dzire",
    categoryId: "sedans",
    categoryLabel: "Sedan",
    image: "/images/fleet-dzire.webp",
    imageAlt:
      "Representative image of a Maruti Suzuki Swift Dzire sedan for rental in Alwal, Hyderabad",
    summary:
      "Refined compact sedan suited for local Hyderabad travel, airport pickups, and business commutes.",
    highlightTag: "City & Airport",
  },
  {
    id: "toyota-etios",
    name: "Toyota Etios",
    categoryId: "sedans",
    categoryLabel: "Sedan",
    image: "/images/fleet-etios.webp",
    imageAlt:
      "Representative image of a Toyota Etios sedan available through Star Cab's Hyderabad",
    imageFit: "contain",
    summary:
      "Spacious cabin and reliable highway composure for outstation trips and executive city travel.",
    highlightTag: "Reliable Comfort",
  },

  // SUVs & MPVs
  {
    id: "toyota-fortuner",
    name: "Toyota Fortuner",
    categoryId: "suvs",
    categoryLabel: "SUV",
    seatingCapacity: "SUV",
    image: "/images/fleet-fortuner.webp",
    imageAlt:
      "Representative image of a white Toyota Fortuner SUV for corporate and wedding travel in Hyderabad",
    imageFit: "contain",
    imageBgClass: "bg-gradient-to-b from-[#2A2E35] via-[#202328] to-[#141619]",
    summary:
      "Commanding full-size SUV offering road presence and comfort for VIP travel, events, and highways.",
    highlightTag: "Executive SUV",
  },
  {
    id: "toyota-innova-7",
    name: "Toyota Innova",
    categoryId: "suvs",
    categoryLabel: "SUVs & MPVs",
    seatingCapacity: "7+1",
    image: "/images/fleet-innova.webp",
    imageAlt:
      "Representative image of a white Toyota Innova 7+1 seater MPV for family and outstation travel",
    imagePositionClass: "object-[center_78%]",
    summary:
      "Trusted 7+1 seater family MPV built for comfortable long-distance tours and airport transfers.",
    highlightTag: "7+1 Seater",
  },
  {
    id: "toyota-innova-crysta-6",
    name: "Toyota Innova Crysta",
    categoryId: "suvs",
    categoryLabel: "SUVs & MPVs",
    seatingCapacity: "6+1",
    image: "/images/fleet-innova-crysta.webp",
    imageAlt:
      "Representative image of a Toyota Innova Crysta 6+1 captain-seat MPV in Hyderabad",
    summary:
      "Premium 6+1 configuration with captain seating for executive highway travel and family trips.",
    highlightTag: "6+1 Captain Seats",
  },
  {
    id: "toyota-innova-crysta-7",
    name: "Toyota Innova Crysta",
    categoryId: "suvs",
    categoryLabel: "SUVs & MPVs",
    seatingCapacity: "7+1",
    image: "/images/fleet-innova-crysta.webp",
    imageAlt:
      "Representative image of a Toyota Innova Crysta 7+1 seater MPV for Hyderabad rentals",
    summary:
      "Spacious 7+1 luxury MPV blending smooth ride quality with generous luggage room.",
    highlightTag: "7+1 Seater",
  },

  // Premium Luxury Cars (brand-level listings where exact models are unconfirmed)
  {
    id: "luxury-bmw",
    name: "BMW",
    categoryId: "luxury",
    categoryLabel: "Luxury Car",
    image: "/images/luxury-bmw.webp",
    imageAlt:
      "Representative image of a BMW luxury car available for weddings and executive travel in Hyderabad",
    summary:
      "German precision and athletic sophistication for executive arrivals, corporate VIPs, and weddings.",
    isLuxury: true,
    highlightTag: "Prestige Marque",
  },
  {
    id: "luxury-audi",
    name: "Audi",
    categoryId: "luxury",
    categoryLabel: "Luxury Car",
    image: "/images/luxury-audi.webp",
    imageAlt:
      "Representative image of an Audi luxury car for rent in Hyderabad through Star Cab's",
    summary:
      "Understated modern elegance crafted for corporate leadership, special events, and celebrations.",
    isLuxury: true,
    highlightTag: "Executive Class",
  },
  {
    id: "luxury-jaguar-xf",
    name: "Jaguar XF",
    categoryId: "luxury",
    categoryLabel: "Luxury Car",
    image: "/images/luxury-jaguar-xf.webp",
    imageAlt:
      "Representative image of a Jaguar XF luxury sports saloon for Hyderabad rentals",
    summary:
      "Dynamic British luxury saloon combining poised styling with refined passenger comfort.",
    isLuxury: true,
    highlightTag: "British Luxury",
  },
  {
    id: "luxury-jaguar-xjl",
    name: "Jaguar XJL",
    categoryId: "luxury",
    categoryLabel: "Luxury Car",
    image: "/images/luxury-jaguar-xjl.webp",
    imageAlt:
      "Representative image of an obsidian black Jaguar XJL long-wheelbase saloon for weddings and VIPs",
    summary:
      "Long-wheelbase flagship limousine offering expansive rear legroom for grand wedding entries.",
    isLuxury: true,
    highlightTag: "Flagship Saloon",
  },
  {
    id: "luxury-mercedes-benz",
    name: "Mercedes-Benz",
    categoryId: "luxury",
    categoryLabel: "Luxury Car",
    image: "/images/luxury-mercedes.webp",
    imageAlt:
      "Representative image of a Mercedes-Benz luxury chauffeur car in Hyderabad",
    summary:
      "Timeless chauffeur-driven poise tailored for diplomatic guests, weddings, and milestone events.",
    isLuxury: true,
    highlightTag: "Chauffeur Standard",
  },
  {
    id: "luxury-bentley",
    name: "Bentley",
    categoryId: "luxury",
    categoryLabel: "Luxury Car",
    image: "/images/luxury-bentley.webp",
    imageAlt:
      "Representative image of a black Bentley ultra-luxury grand tourer for wedding and VIP bookings in Hyderabad",
    summary:
      "Bespoke ultra-luxury grand touring presence reserved for extraordinary celebrations and red-carpet arrivals.",
    isLuxury: true,
    highlightTag: "Ultra-Luxury",
  },

  // Tempo Travellers
  {
    id: "tempo-traveller-12",
    name: "Tempo Traveller",
    categoryId: "tempo",
    categoryLabel: "Tempo Traveller",
    seatingCapacity: "12+1",
    image: "/images/fleet-tempo.webp",
    imageAlt:
      "Representative image of a 12+1 seater Tempo Traveller for group tours in Secunderabad and Hyderabad",
    imagePositionClass: "object-[center_58%]",
    summary:
      "Well-proportioned 12+1 seater ideal for close-knit family tours, weekend trips, and corporate teams.",
    highlightTag: "12+1 Seater",
  },
  {
    id: "tempo-traveller-16",
    name: "Tempo Traveller",
    categoryId: "tempo",
    categoryLabel: "Tempo Traveller",
    seatingCapacity: "16+1",
    image: "/images/fleet-tempo.webp",
    imageAlt:
      "Representative image of a 16+1 seater Tempo Traveller available in Hyderabad",
    imagePositionClass: "object-[center_58%]",
    summary:
      "Extended 16+1 group traveller with generous aisle space for pilgrimages and outstation tours.",
    highlightTag: "16+1 Seater",
  },

  // Luxury Buses
  {
    id: "sml-ultra-luxury-21",
    name: "SML Ultra Luxury Bus",
    categoryId: "buses",
    categoryLabel: "Luxury Bus",
    seatingCapacity: "21+1",
    image: "/images/fleet-sml-bus.webp",
    imageAlt:
      "Representative image of a 21+1 seater SML Ultra Luxury Bus for group travel in Hyderabad",
    imageFit: "contain",
    imageBgClass: "bg-gradient-to-b from-[#2A2E35] via-[#202328] to-[#141619]",
    summary:
      "Compact 21+1 ultra-luxury coach crafted for wedding guest shuttles and corporate delegations.",
    highlightTag: "21+1 Seater",
  },
  {
    id: "sml-ultra-luxury-27",
    name: "SML Ultra Luxury Bus",
    categoryId: "buses",
    categoryLabel: "Luxury Bus",
    seatingCapacity: "27+1",
    image: "/images/fleet-sml-bus.webp",
    imageAlt:
      "Representative image of a 27+1 seater SML Ultra Luxury Bus in Secunderabad",
    imageFit: "contain",
    imageBgClass: "bg-gradient-to-b from-[#2A2E35] via-[#202328] to-[#141619]",
    summary:
      "Comfortable 27+1 executive coach suited for mid-sized group tours, events, and institutional trips.",
    highlightTag: "27+1 Seater",
  },
  {
    id: "luxury-bus-40",
    name: "Luxury Bus",
    categoryId: "buses",
    categoryLabel: "Luxury Bus",
    seatingCapacity: "40 Seater",
    image: "/images/fleet-luxury-bus.webp",
    imageAlt:
      "Representative image of a 40-seater Luxury Bus for group travel from Hyderabad",
    summary:
      "Full-size 40-seater coach delivering long-distance comfort for educational tours and large gatherings.",
    highlightTag: "40 Seater",
  },
  {
    id: "luxury-bus-50",
    name: "Luxury Bus",
    categoryId: "buses",
    categoryLabel: "Luxury Bus",
    seatingCapacity: "50 Seater",
    image: "/images/fleet-luxury-bus.webp",
    imageAlt:
      "Representative image of a 50-seater Luxury Bus rental in Hyderabad by Star Cab's",
    summary:
      "Maximum-capacity 50-seater touring coach built for grand wedding convoys, pilgrimages, and corporate offsites.",
    highlightTag: "50 Seater",
  },
];

export const VEHICLE_CATEGORY_OPTIONS = [
  "Sedan Cars",
  "SUVs & MPVs",
  "Luxury Cars",
  "Tempo Travellers",
  "Luxury Buses",
  "Self-Drive Cars",
] as const;
