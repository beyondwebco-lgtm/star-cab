export interface LandingPageFaq {
  question: string;
  answer: string;
}

export interface LandingPageConfig {
  slug: string;
  breadcrumbLabel: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  ogImage: string;
  eyebrow: string;
  heroTitle: string;
  heroAccent: string;
  heroDescription: string;
  serviceType: string;
  highlightsTitle: string;
  highlightsDescription: string;
  highlights: { title: string; detail: string }[];
  coverageAreas: string[];
  vehicleIds: string[];
  defaultCategory: string;
  defaultVehicle: string;
  defaultTravelType: string;
  whatsappMessage: string;
  faqs: LandingPageFaq[];
  relatedSlugs: string[];
}

export const LANDING_PAGES: Record<string, LandingPageConfig> = {
  "airport-taxi-hyderabad": {
    slug: "airport-taxi-hyderabad",
    breadcrumbLabel: "Airport Taxi Hyderabad",
    metaTitle: "Airport Taxi in Hyderabad (RGIA) | Chauffeur Pickups & Drops",
    metaDescription:
      "Book reliable airport taxi transfers to and from Rajiv Gandhi International Airport (RGIA) Shamshabad with Star Cab's. Sedans, Innova Crysta 6+1/7+1, and Tempo Travellers serving Alwal, Secunderabad & Hyderabad.",
    keywords: [
      "Airport taxi Hyderabad",
      "RGIA airport cab Hyderabad",
      "Shamshabad airport pickup Secunderabad",
      "Alwal to RGIA airport cab",
      "Innova Crysta airport transfer Hyderabad",
    ],
    ogImage: "/images/hero-1.jpg",
    eyebrow: "RGIA Shamshabad Transfers",
    heroTitle: "Airport Taxi in",
    heroAccent: "Hyderabad.",
    heroDescription:
      "Coordinated chauffeur-driven pickups and drops between Rajiv Gandhi International Airport (RGIA), Alwal, Secunderabad, and Greater Hyderabad.",
    serviceType: "Airport Transfer Service",
    highlightsTitle: "Seamless Airport Travel Across Hyderabad",
    highlightsDescription:
      "Whether you are travelling solo with a sedan or arriving with family and luggage in an Innova Crysta or Tempo Traveller, Star Cab's coordinates airport transfers tailored to your flight schedule.",
    highlights: [
      {
        title: "Sedans, SUVs & Group Vans",
        detail:
          "Choose from Swift Dzire, Toyota Etios, 6+1 & 7+1 Innova Crysta, or 12+1 / 16+1 Tempo Travellers depending on passenger and luggage volume.",
      },
      {
        title: "Direct Chauffeur Coordination",
        detail:
          "Share your flight timing and pickup address in Alwal, Secunderabad, or Hyderabad for direct dispatch coordination.",
      },
      {
        title: "VIP & Corporate Arrivals",
        detail:
          "Executive sedans and luxury marques (BMW, Audi, Mercedes-Benz, Jaguar) available subject to prior reservation.",
      },
      {
        title: "Transparent Enquiry & Confirmation",
        detail:
          "Confirm availability and applicable airport transfer tariffs directly via phone or WhatsApp before your journey.",
      },
    ],
    coverageAreas: [
      "RGIA Shamshabad Airport",
      "Alwal & Bolarum",
      "Secunderabad & Sainikpuri",
      "Begumpet & Paradise",
      "Jubilee Hills & Banjara Hills",
      "HITEC City & Gachibowli",
    ],
    vehicleIds: [
      "maruti-swift-dzire",
      "toyota-etios",
      "toyota-innova-crysta-6",
      "toyota-innova-crysta-7",
      "tempo-traveller-12",
    ],
    defaultCategory: "Sedan Cars",
    defaultVehicle: "Maruti Suzuki Swift Dzire",
    defaultTravelType: "Airport Transfer",
    whatsappMessage:
      "Hello Star Cab's, I would like to enquire about an Airport Taxi transfer to/from RGIA Hyderabad.",
    faqs: [
      {
        question: "How do I book an airport taxi from Alwal or Secunderabad to RGIA?",
        answer:
          "Submit your flight date, pickup time, and passenger count using the enquiry form on this page or call +91 98665 96584. Our team will confirm vehicle availability and tariff details.",
      },
      {
        question: "Which vehicles are available for Hyderabad airport transfers?",
        answer:
          "We offer sedans (Swift Dzire, Toyota Etios), MPVs (Toyota Innova 7+1, Innova Crysta 6+1 & 7+1), luxury cars on prior request, and 12+1 / 16+1 Tempo Travellers for larger groups.",
      },
      {
        question: "Are bookings confirmed automatically when I submit the form?",
        answer:
          "No. Submitting the form prepares a structured WhatsApp enquiry to Star Cab's. All bookings are subject to vehicle availability and direct confirmation by our team.",
      },
    ],
    relatedSlugs: [
      "cab-service-alwal",
      "cab-service-secunderabad",
      "innova-crysta-rental-hyderabad",
    ],
  },

  "outstation-cabs-hyderabad": {
    slug: "outstation-cabs-hyderabad",
    breadcrumbLabel: "Outstation Cabs Hyderabad",
    metaTitle: "Outstation Cabs from Hyderabad | Sedans, SUVs & Group Coaches",
    metaDescription:
      "Hire outstation cabs from Hyderabad and Secunderabad with Star Cab's. Highway-ready sedans, Toyota Innova Crysta, Tempo Travellers & 21+1 to 50-seater buses for Telangana and interstate trips.",
    keywords: [
      "Outstation cabs Hyderabad",
      "Hyderabad outstation car rental",
      "Innova Crysta outstation Hyderabad",
      "Weekend trip cabs Secunderabad",
      "Intercity cab booking Hyderabad",
    ],
    ogImage: "/images/fleet-innova-crysta.webp",
    eyebrow: "Intercity & Highway Travel",
    heroTitle: "Outstation Cabs from",
    heroAccent: "Hyderabad.",
    heroDescription:
      "Highway-ready sedans, 6+1 and 7+1 Innova Crystas, Tempo Travellers, and touring coaches for family tours, pilgrimages, and corporate outstation travel.",
    serviceType: "Outstation Cab & Coach Rental",
    highlightsTitle: "Built for Long-Distance Comfort",
    highlightsDescription:
      "Since 2016, Star Cab's has supported families, pilgrims, and corporate teams travelling from Hyderabad and Secunderabad across Telangana and neighbouring states.",
    highlights: [
      {
        title: "5-Seater to 50-Seater Options",
        detail:
          "Scale from compact sedans for 2–4 travellers up to 12+1/16+1 Tempo Travellers and 40/50-seater coaches.",
      },
      {
        title: "Experienced Highway Chauffeurs",
        detail:
          "Seasoned drivers familiar with Telangana, Andhra Pradesh, Karnataka, and Maharashtra highway corridors.",
      },
      {
        title: "Custom Multi-Day Itineraries",
        detail:
          "Plan pilgrimages, hill-station getaways, wedding travel, or multi-city business visits with clear trip scheduling.",
      },
      {
        title: "Direct Tariff Verification",
        detail:
          "Receive accurate outstation quotes tailored to your exact route, dates, and vehicle category before confirming.",
      },
    ],
    coverageAreas: [
      "Srisailam & Yadagirigutta",
      "Tirupati & Vijayawada",
      "Warangal & Karimnagar",
      "Nizamabad & Adilabad",
      "Bengaluru & Pune Corridors",
      "Shirdi & Temple Circuits",
    ],
    vehicleIds: [
      "toyota-etios",
      "toyota-innova-7",
      "toyota-innova-crysta-6",
      "toyota-innova-crysta-7",
      "tempo-traveller-12",
      "tempo-traveller-16",
    ],
    defaultCategory: "SUVs & MPVs",
    defaultVehicle: "Toyota Innova Crysta (7+1)",
    defaultTravelType: "Outstation Trip",
    whatsappMessage:
      "Hello Star Cab's, I would like to enquire about an Outstation Cab from Hyderabad.",
    faqs: [
      {
        question: "How is outstation cab pricing calculated?",
        answer:
          "Outstation tariffs depend on the selected vehicle category, travel dates, total distance, and trip duration. Share your itinerary via WhatsApp or call +91 98665 96584 for an accurate quote.",
      },
      {
        question: "Can we book an Innova Crysta or Tempo Traveller for multi-day tours?",
        answer:
          "Yes. We provide 6+1 and 7+1 Toyota Innova Crysta MPVs as well as 12+1 and 16+1 Tempo Travellers for multi-day outstation trips, subject to availability.",
      },
      {
        question: "Do you offer outstation pickups from Alwal and Secunderabad?",
        answer:
          "Yes, our head office is in Risalabazar, Secunderabad (Alwal / Bolarum), and we arrange outstation pickups across Greater Hyderabad.",
      },
    ],
    relatedSlugs: [
      "innova-crysta-rental-hyderabad",
      "tempo-traveller-rental-hyderabad",
      "bus-rental-hyderabad",
    ],
  },

  "car-rental-hyderabad": {
    slug: "car-rental-hyderabad",
    breadcrumbLabel: "Car Rental Hyderabad",
    metaTitle: "Car Rental in Hyderabad | Chauffeur-Driven, Luxury & Self-Drive",
    metaDescription:
      "Complete car rental solutions in Hyderabad by Star Cab's (Est. 2016). Sedans, SUVs, luxury cars (BMW, Audi, Mercedes-Benz, Jaguar, Bentley), and self-drive cars on verification.",
    keywords: [
      "Car rental Hyderabad",
      "Car rentals in Hyderabad",
      "Luxury car rental Hyderabad",
      "Self drive car rental Hyderabad",
      "Wedding car rental Hyderabad",
    ],
    ogImage: "/images/luxury-bmw.webp",
    eyebrow: "Complete Fleet Solutions",
    heroTitle: "Car Rental in",
    heroAccent: "Hyderabad.",
    heroDescription:
      "From everyday sedans and family SUVs to prestige luxury marques and verified self-drive options—serving Hyderabad and Secunderabad since 2016.",
    serviceType: "Car Rental Service",
    highlightsTitle: "One Trusted Fleet for Every Occasion",
    highlightsDescription:
      "Star Cab's combines local reliability in Alwal and Secunderabad with a diverse fleet spanning practical city sedans, executive SUVs, and statement wedding cars.",
    highlights: [
      {
        title: "Chauffeur-Driven & Self-Drive",
        detail:
          "Book chauffeur-driven cars for stress-free city or outstation travel, or enquire about eligible self-drive cars.",
      },
      {
        title: "Prestige Luxury Marques",
        detail:
          "BMW, Audi, Jaguar XF, Jaguar XJL, Mercedes-Benz, and Bentley options for weddings and VIP movements.",
      },
      {
        title: "Corporate & Event Readiness",
        detail:
          "Coordinated vehicle deployment for corporate delegations, conferences, and family celebrations.",
      },
      {
        title: "10+ Years in Hyderabad",
        detail:
          "Founded by K. Srikanth Goud on 6th August 2016 with transparent communication and direct customer support.",
      },
    ],
    coverageAreas: [
      "Alwal & Secunderabad",
      "Banjara Hills & Jubilee Hills",
      "HITEC City & Financial District",
      "Madhapur & Kondapur",
      "Begumpet & Somajiguda",
      "RGIA Airport & Outstation",
    ],
    vehicleIds: [
      "maruti-swift-dzire",
      "toyota-etios",
      "toyota-innova-crysta-6",
      "toyota-fortuner",
      "luxury-bmw",
      "luxury-mercedes-benz",
    ],
    defaultCategory: "Sedan Cars",
    defaultVehicle: "Maruti Suzuki Swift Dzire",
    defaultTravelType: "Local Trip",
    whatsappMessage:
      "Hello Star Cab's, I would like to enquire about Car Rental options in Hyderabad.",
    faqs: [
      {
        question: "Do you provide both chauffeur-driven and self-drive cars in Hyderabad?",
        answer:
          "Yes. Chauffeur-driven cars are available across all categories. Self-drive rentals are available on select eligible vehicles subject to valid driving licence, ID verification, and deposit terms.",
      },
      {
        question: "Are luxury cars like BMW, Audi, and Mercedes-Benz available for weddings?",
        answer:
          "Yes, subject to prior reservation and availability for your event dates. Contact us directly to confirm specific luxury models.",
      },
      {
        question: "How can I check car rental availability and pricing?",
        answer:
          "Call +91 98665 96584 or submit the Booking Enquiry Form on this page to send your trip details via WhatsApp.",
      },
    ],
    relatedSlugs: [
      "innova-crysta-rental-hyderabad",
      "airport-taxi-hyderabad",
      "outstation-cabs-hyderabad",
    ],
  },

  "innova-crysta-rental-hyderabad": {
    slug: "innova-crysta-rental-hyderabad",
    breadcrumbLabel: "Innova Crysta Rental Hyderabad",
    metaTitle: "Innova Crysta Rental in Hyderabad | 6+1 & 7+1 Seater MPVs",
    metaDescription:
      "Rent Toyota Innova Crysta (6+1 captain seats & 7+1 seater) and Toyota Innova in Hyderabad & Secunderabad. Ideal for airport transfers, family outstation tours, and corporate travel.",
    keywords: [
      "Innova Crysta rental Hyderabad",
      "Innova Crysta 6+1 captain seats Hyderabad",
      "Innova Crysta 7+1 Hyderabad",
      "Innova cab Secunderabad",
      "Innova Crysta outstation Hyderabad",
    ],
    ogImage: "/images/fleet-innova-crysta.webp",
    eyebrow: "Executive & Family MPV",
    heroTitle: "Innova Crysta Rental",
    heroAccent: "Hyderabad.",
    heroDescription:
      "Spacious 6+1 captain-seat and 7+1 seater Toyota Innova Crysta MPVs for highway tours, RGIA airport transfers, and corporate travel.",
    serviceType: "Innova Crysta MPV Rental",
    highlightsTitle: "Why Travellers Choose the Innova Crysta",
    highlightsDescription:
      "The Toyota Innova Crysta remains Hyderabad's preferred MPV for executive road travel and comfortable family journeys, offering generous legroom and luggage space.",
    highlights: [
      {
        title: "6+1 Captain Seats & 7+1 Options",
        detail:
          "Choose 6+1 individual captain seats for executive comfort or 7+1 seating for larger family groups.",
      },
      {
        title: "Airport & Outstation Ready",
        detail:
          "Ample boot space for airport suitcases and relaxed suspension for long Telangana and interstate highways.",
      },
      {
        title: "Corporate & VIP Movement",
        detail:
          "Clean, well-presented MPVs suited for business visitors, site visits, and family wedding guests.",
      },
      {
        title: "Standard Toyota Innova Also Available",
        detail:
          "We also maintain 7+1 Toyota Innova and Toyota Fortuner SUV options in our SUVs & MPVs fleet.",
      },
    ],
    coverageAreas: [
      "Alwal & Secunderabad",
      "Hyderabad City & IT Corridor",
      "RGIA Shamshabad Airport",
      "Srisailam, Warangal & Yadagirigutta",
      "Tirupati & Vijayawada",
      "Telangana & Interstate Routes",
    ],
    vehicleIds: [
      "toyota-innova-crysta-6",
      "toyota-innova-crysta-7",
      "toyota-innova-7",
      "toyota-fortuner",
    ],
    defaultCategory: "SUVs & MPVs",
    defaultVehicle: "Toyota Innova Crysta (6+1)",
    defaultTravelType: "Outstation Trip",
    whatsappMessage:
      "Hello Star Cab's, I would like to enquire about Toyota Innova Crysta rental in Hyderabad.",
    faqs: [
      {
        question: "What seating configurations do you have for Toyota Innova Crysta?",
        answer:
          "Star Cab's offers both 6+1 (captain seats) and 7+1 seating configurations for the Toyota Innova Crysta, subject to availability on your travel dates.",
      },
      {
        question: "Is the Innova Crysta suitable for RGIA airport pickups with luggage?",
        answer:
          "Yes, the Innova Crysta is frequently booked for family and corporate airport transfers due to its cabin comfort and luggage capacity.",
      },
      {
        question: "Can I book an Innova Crysta for local Hyderabad full-day use?",
        answer:
          "Yes, we support local trips, airport transfers, corporate duties, and outstation tours. Contact +91 98665 96584 for availability and pricing.",
      },
    ],
    relatedSlugs: [
      "outstation-cabs-hyderabad",
      "airport-taxi-hyderabad",
      "tempo-traveller-rental-hyderabad",
    ],
  },

  "tempo-traveller-rental-hyderabad": {
    slug: "tempo-traveller-rental-hyderabad",
    breadcrumbLabel: "Tempo Traveller Rental Hyderabad",
    metaTitle: "Tempo Traveller Rental in Hyderabad | 12+1 & 16+1 Seater",
    metaDescription:
      "Book 12+1 and 16+1 seater Tempo Travellers in Hyderabad and Secunderabad with Star Cab's. Ideal for family tours, pilgrimages, wedding guest transport, and corporate offsites.",
    keywords: [
      "Tempo Traveller rental Hyderabad",
      "12+1 Tempo Traveller Hyderabad",
      "16+1 Tempo Traveller Secunderabad",
      "Group travel Tempo Traveller Alwal",
      "Tempo Traveller outstation Hyderabad",
    ],
    ogImage: "/images/fleet-tempo.webp",
    eyebrow: "Group & Family Travel",
    heroTitle: "Tempo Traveller Rental",
    heroAccent: "Hyderabad.",
    heroDescription:
      "Comfortable 12+1 and 16+1 seater Tempo Travellers for family pilgrimages, wedding guest logistics, and corporate team outings.",
    serviceType: "Tempo Traveller Group Rental",
    highlightsTitle: "Travel Together Without Splitting Vehicles",
    highlightsDescription:
      "Keep your entire family or team together in a single spacious Tempo Traveller, coordinated directly from our Secunderabad base.",
    highlights: [
      {
        title: "12+1 & 16+1 Confirmed Capacities",
        detail:
          "Select the 12+1 seater for compact groups or the 16+1 seater for extended family and team tours.",
      },
      {
        title: "Ideal for Pilgrimages & Tours",
        detail:
          "Popular for Srisailam, Tirupati, Yadagirigutta, Shirdi, and weekend Telangana sightseeing.",
      },
      {
        title: "Wedding & Event Shuttles",
        detail:
          "Coordinate smooth guest transfers between hotels, railway stations, RGIA Airport, and wedding venues.",
      },
      {
        title: "Upgradeable to 21+1+ Coaches",
        detail:
          "If your group grows beyond 16 passengers, seamlessly step up to our 21+1 or 27+1 SML Ultra Luxury Buses.",
      },
    ],
    coverageAreas: [
      "Alwal, Bolarum & Sainikpuri",
      "Secunderabad & Hyderabad",
      "RGIA Airport Group Pickups",
      "Telangana Pilgrimage Routes",
      "Andhra Pradesh & Karnataka Tours",
      "Corporate Team Offsites",
    ],
    vehicleIds: [
      "tempo-traveller-12",
      "tempo-traveller-16",
      "sml-ultra-luxury-21",
    ],
    defaultCategory: "Tempo Travellers",
    defaultVehicle: "Tempo Traveller (12+1)",
    defaultTravelType: "Group Travel",
    whatsappMessage:
      "Hello Star Cab's, I would like to enquire about a 12+1 / 16+1 Tempo Traveller rental in Hyderabad.",
    faqs: [
      {
        question: "What Tempo Traveller seating options are available?",
        answer:
          "We offer 12+1 seater and 16+1 seater Tempo Travellers. For larger groups, we also provide 21+1, 27+1, 40-seater, and 50-seater luxury buses.",
      },
      {
        question: "Can we hire a Tempo Traveller for outstation family tours?",
        answer:
          "Yes, Tempo Travellers are available for both local Hyderabad events and multi-day outstation trips, subject to availability.",
      },
      {
        question: "How far in advance should we enquire for wedding or weekend dates?",
        answer:
          "We recommend enquiring as early as possible for wedding seasons and long weekends so our team can confirm vehicle allocation.",
      },
    ],
    relatedSlugs: [
      "bus-rental-hyderabad",
      "outstation-cabs-hyderabad",
      "innova-crysta-rental-hyderabad",
    ],
  },

  "bus-rental-hyderabad": {
    slug: "bus-rental-hyderabad",
    breadcrumbLabel: "Bus Rental Hyderabad",
    metaTitle: "Luxury Bus Rental in Hyderabad | 21+1, 27+1, 40 & 50-Seater",
    metaDescription:
      "Hire 21+1 & 27+1 SML Ultra Luxury Buses and 40-seater & 50-seater touring coaches in Hyderabad and Secunderabad with Star Cab's. Ideal for weddings, corporate events & tours.",
    keywords: [
      "Bus rental Hyderabad",
      "50 seater bus rental Hyderabad",
      "40 seater bus rental Hyderabad",
      "21+1 luxury bus Secunderabad",
      "Wedding bus rental Hyderabad",
    ],
    ogImage: "/images/fleet-luxury-bus.webp",
    eyebrow: "21+1 to 50-Seater Coaches",
    heroTitle: "Luxury Bus Rental",
    heroAccent: "Hyderabad.",
    heroDescription:
      "21+1 and 27+1 SML Ultra Luxury Buses alongside 40-seater and 50-seater coaches for weddings, corporate offsites, and institutional tours.",
    serviceType: "Luxury Bus & Coach Rental",
    highlightsTitle: "Large-Group Logistics Done Right",
    highlightsDescription:
      "From mid-sized corporate delegations to 50-guest wedding convoys, Star Cab's provides reliable coach transportation across Hyderabad and Telangana.",
    highlights: [
      {
        title: "21+1 & 27+1 SML Ultra Luxury",
        detail:
          "Executive mini-coaches designed for wedding guest shuttles, VIP groups, and corporate team movement.",
      },
      {
        title: "40-Seater & 50-Seater Coaches",
        detail:
          "Full-size touring buses engineered for educational tours, pilgrimages, and large celebration convoys.",
      },
      {
        title: "Multi-Vehicle Event Coordination",
        detail:
          "Combine buses with Tempo Travellers and luxury bridal cars under a single point of contact.",
      },
      {
        title: "Dedicated Dispatch Support",
        detail:
          "Direct coordination from our Risalabazar, Secunderabad office with verified route planning.",
      },
    ],
    coverageAreas: [
      "Hyderabad & Secunderabad Venues",
      "Alwal, Kompally & Shamirpet Resorts",
      "Ramoji Film City & Outskirts",
      "Educational & Institutional Tours",
      "Telangana & Interstate Group Tours",
      "Corporate Conference Shuttles",
    ],
    vehicleIds: [
      "sml-ultra-luxury-21",
      "sml-ultra-luxury-27",
      "luxury-bus-40",
      "luxury-bus-50",
    ],
    defaultCategory: "Luxury Buses",
    defaultVehicle: "Luxury Bus (40 Seater)",
    defaultTravelType: "Group Travel",
    whatsappMessage:
      "Hello Star Cab's, I would like to enquire about a Luxury Bus rental in Hyderabad.",
    faqs: [
      {
        question: "What bus seating capacities does Star Cab's provide?",
        answer:
          "We offer 21+1 and 27+1 SML Ultra Luxury Buses as well as 40-seater and 50-seater Luxury Buses.",
      },
      {
        question: "Can we book multiple buses for a wedding in Hyderabad or Secunderabad?",
        answer:
          "Yes, subject to availability on your event dates. Share your venue locations, dates, and passenger count for a coordinated fleet plan.",
      },
      {
        question: "Do your buses operate for outstation tours from Hyderabad?",
        answer:
          "Yes, our luxury buses are available for both local Hyderabad event shuttles and outstation group tours.",
      },
    ],
    relatedSlugs: [
      "tempo-traveller-rental-hyderabad",
      "outstation-cabs-hyderabad",
      "cab-service-secunderabad",
    ],
  },

  "cab-service-alwal": {
    slug: "cab-service-alwal",
    breadcrumbLabel: "Cab Service in Alwal",
    metaTitle: "Cab Service in Alwal, Hyderabad | Star Cab's (Est. 2016)",
    metaDescription:
      "Trusted local & outstation cab service in Alwal & Bolarum, Hyderabad. Star Cab's (Est. 2016) offers sedans, Innova Crysta, self-drive cars, Tempo Travellers & buses.",
    keywords: [
      "Cab service in Alwal",
      "Car rentals in Alwal",
      "Alwal taxi service",
      "Self drive cars in Alwal",
      "Bolarum cab service",
    ],
    ogImage: "/images/hero-1.jpg",
    eyebrow: "Local Roots Since 2016",
    heroTitle: "Cab Service in",
    heroAccent: "Alwal.",
    heroDescription:
      "Serving Alwal, Bolarum, and Risalabazar since 6th August 2016 with sedans, Innova Crystas, luxury wedding cars, self-drive options, and group coaches.",
    serviceType: "Local & Outstation Cab Service in Alwal",
    highlightsTitle: "Your Neighbourhood Fleet in Alwal & Bolarum",
    highlightsDescription:
      "Located right at Banjara Village Colony, Risalabazar (Secunderabad – 500010), Star Cab's provides prompt local dispatches and transparent communication.",
    highlights: [
      {
        title: "Headquartered Nearby",
        detail:
          "Our office in Risalabazar / Bolarum enables quick coordination for Alwal, Lothkunta, Yapral, and Sainikpuri pickups.",
      },
      {
        title: "Every Vehicle Category",
        detail:
          "From 5-seater Swift Dzire and Etios sedans to 7+1 Innova Crysta, luxury cars, and 50-seater buses.",
      },
      {
        title: "Self-Drive Enquiries Welcome",
        detail:
          "Check eligible self-drive vehicles and verification requirements directly with our Alwal/Secunderabad team.",
      },
      {
        title: "RGIA Airport & Outstation",
        detail:
          "Early-morning airport drops and weekend family outstation trips departing directly from Alwal.",
      },
    ],
    coverageAreas: [
      "Alwal & Old Alwal",
      "Bolarum & Risalabazar",
      "Lothkunta & Trimulgherry",
      "Yapral & Sainikpuri",
      "Kompally & Suchitra",
      "RGIA Airport & Outstation",
    ],
    vehicleIds: [
      "maruti-swift-dzire",
      "toyota-etios",
      "toyota-innova-crysta-6",
      "toyota-innova-crysta-7",
      "tempo-traveller-12",
    ],
    defaultCategory: "Sedan Cars",
    defaultVehicle: "Maruti Suzuki Swift Dzire",
    defaultTravelType: "Local Trip",
    whatsappMessage:
      "Hello Star Cab's, I would like to enquire about a cab pickup in Alwal / Bolarum.",
    faqs: [
      {
        question: "Where is Star Cab's located near Alwal?",
        answer:
          "Our office is at Plot No. 25, Banjara Village Colony, Risalabazar, Secunderabad – 500010, Telangana (Alwal / Bolarum area).",
      },
      {
        question: "Can I book an early morning airport cab from Alwal to RGIA?",
        answer:
          "Yes. Share your pickup time and location in Alwal via the enquiry form or call +91 98665 96584 to confirm vehicle availability.",
      },
      {
        question: "Are self-drive cars available in Alwal?",
        answer:
          "Yes, select vehicles are offered for self-drive subject to valid driving licence, ID verification, and security deposit terms. Contact us directly to confirm eligibility.",
      },
    ],
    relatedSlugs: [
      "cab-service-secunderabad",
      "airport-taxi-hyderabad",
      "car-rental-hyderabad",
    ],
  },

  "cab-service-secunderabad": {
    slug: "cab-service-secunderabad",
    breadcrumbLabel: "Cab Service in Secunderabad",
    metaTitle: "Cab Service in Secunderabad | Car, Tempo & Bus Rentals",
    metaDescription:
      "Reliable cab service and car rentals in Secunderabad by Star Cab's (Est. 2016). Sedans, Innova Crysta, luxury wedding cars, Tempo Travellers & buses up to 50 seats.",
    keywords: [
      "Cab service in Secunderabad",
      "Car rental Secunderabad",
      "Secunderabad railway station cab",
      "Tempo Traveller rentals Secunderabad",
      "Luxury cars Secunderabad",
    ],
    ogImage: "/images/luxury-mercedes.webp",
    eyebrow: "Secunderabad & Cantonment",
    heroTitle: "Cab Service in",
    heroAccent: "Secunderabad.",
    heroDescription:
      "Complete car, Tempo Traveller, and luxury bus rentals across Secunderabad, Trimulgherry, Bowenpally, Sainikpuri, and Cantonment areas.",
    serviceType: "Cab & Fleet Rental Service in Secunderabad",
    highlightsTitle: "Dependable Travel Across Secunderabad",
    highlightsDescription:
      "Founded in Secunderabad in 2016 by K. Srikanth Goud, Star Cab's supports railway station transfers, corporate commutes, weddings, and group tours.",
    highlights: [
      {
        title: "Railway Station & Airport Transfers",
        detail:
          "Coordinated pickups from Secunderabad Junction and transfers to RGIA Shamshabad Airport.",
      },
      {
        title: "Wedding & VIP Fleet",
        detail:
          "BMW, Audi, Jaguar, Mercedes-Benz, Bentley, and Toyota Fortuner options for Secunderabad weddings and receptions.",
      },
      {
        title: "Tempo Travellers & Buses",
        detail:
          "12+1 and 16+1 Tempo Travellers plus 21+1 to 50-seater luxury buses for group movements.",
      },
      {
        title: "Direct Owner-Led Accountability",
        detail:
          "10+ years of local service with direct telephone and WhatsApp support.",
      },
    ],
    coverageAreas: [
      "Secunderabad Junction & Paradise",
      "Trimulgherry & Karkhana",
      "Bowenpally & Begumpet",
      "Sainikpuri & AS Rao Nagar",
      "Bolarum & Alwal",
      "Malkajgiri & Tarnaka",
    ],
    vehicleIds: [
      "maruti-swift-dzire",
      "toyota-innova-crysta-6",
      "luxury-bmw",
      "luxury-mercedes-benz",
      "tempo-traveller-12",
      "sml-ultra-luxury-21",
    ],
    defaultCategory: "SUVs & MPVs",
    defaultVehicle: "Toyota Innova Crysta (6+1)",
    defaultTravelType: "Local Trip",
    whatsappMessage:
      "Hello Star Cab's, I would like to enquire about a cab or vehicle rental in Secunderabad.",
    faqs: [
      {
        question: "Do you provide pickups from Secunderabad Railway Station?",
        answer:
          "Yes, we provide chauffeur-driven pickups and drops for Secunderabad Railway Station as well as RGIA Airport, subject to prior booking confirmation.",
      },
      {
        question: "Can I hire a Tempo Traveller or bus in Secunderabad for a wedding?",
        answer:
          "Yes. We offer 12+1 and 16+1 Tempo Travellers and 21+1 to 50-seater luxury buses for wedding guest transportation.",
      },
      {
        question: "How do I reach Star Cab's in Secunderabad?",
        answer:
          "Call +91 98665 96584 or +91 70139 62181, or visit our office at Plot No. 25, Banjara Village Colony, Risalabazar, Secunderabad – 500010.",
      },
    ],
    relatedSlugs: [
      "cab-service-alwal",
      "airport-taxi-hyderabad",
      "bus-rental-hyderabad",
    ],
  },
};

export const LANDING_PAGE_SLUGS = Object.keys(LANDING_PAGES);
