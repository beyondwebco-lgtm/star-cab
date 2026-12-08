export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | "Car"
    | "MapPin"
    | "Plane"
    | "Briefcase"
    | "Heart"
    | "Crown"
    | "KeyRound"
    | "Users"
    | "Compass"
    | "Bus"
    | "BusFront"
    | "Sparkles";
  categoryHint: string;
  image?: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "local-car-rentals",
    title: "Local Car Rentals",
    description:
      "Reliable point-to-point and hourly travel across Alwal, Secunderabad, and Greater Hyderabad.",
    iconName: "Car",
    categoryHint: "Sedan Cars",
  },
  {
    id: "outstation-trips",
    title: "Outstation Trips",
    description:
      "Comfortable highway-ready sedans, SUVs, and coaches for intercity and weekend getaways.",
    iconName: "MapPin",
    categoryHint: "SUVs & MPVs",
  },
  {
    id: "airport-transfers",
    title: "Airport Transfers",
    description:
      "Punctual pickups and drops to Rajiv Gandhi International Airport with seamless coordination.",
    iconName: "Plane",
    categoryHint: "Sedan Cars",
  },
  {
    id: "corporate-transportation",
    title: "Corporate Transportation",
    description:
      "Executive sedans, SUVs, and team shuttles tailored for business delegations and daily office travel.",
    iconName: "Briefcase",
    categoryHint: "Luxury Cars",
  },
  {
    id: "wedding-car-rentals",
    title: "Wedding Car Rentals",
    description:
      "Statement luxury cars and guest coaches for bridal entries, baraat processions, and venue transfers.",
    iconName: "Heart",
    categoryHint: "Luxury Cars",
  },
  {
    id: "luxury-car-rentals",
    title: "Luxury Car Rentals",
    description:
      "BMW, Audi, Mercedes-Benz, Jaguar, and Bentley options for VIP arrivals and milestone occasions.",
    iconName: "Crown",
    categoryHint: "Luxury Cars",
  },
  {
    id: "self-drive-car-rentals",
    title: "Self-Drive Car Rentals",
    description:
      "Drive at your own pace. Contact Star Cab's directly to confirm eligible vehicles and documentation.",
    iconName: "KeyRound",
    categoryHint: "Self-Drive Cars",
  },
  {
    id: "family-trips",
    title: "Family Trips",
    description:
      "Spacious 6+1 and 7+1 Innova Crysta MPVs and Tempo Travellers crafted for relaxed family journeys.",
    iconName: "Users",
    categoryHint: "SUVs & MPVs",
  },
  {
    id: "group-tours",
    title: "Group Tours",
    description:
      "Coordinated multi-passenger travel for pilgrimages, educational excursions, and holiday tours.",
    iconName: "Compass",
    categoryHint: "Tempo Travellers",
  },
  {
    id: "tempo-traveller-rentals",
    title: "Tempo Traveller Rentals",
    description:
      "12+1 and 16+1 seater Tempo Travellers offering comfortable group seating for regional travel.",
    iconName: "Bus",
    categoryHint: "Tempo Travellers",
  },
  {
    id: "luxury-bus-rentals",
    title: "Luxury Bus Rentals",
    description:
      "21+1 and 27+1 SML Ultra Luxury Buses alongside 40-seater and 50-seater touring coaches.",
    iconName: "BusFront",
    categoryHint: "Luxury Buses",
  },
  {
    id: "event-transportation",
    title: "Event Transportation",
    description:
      "Dedicated fleet logistics for conferences, receptions, celebrations, and multi-vehicle guest movement.",
    iconName: "Sparkles",
    categoryHint: "Luxury Buses",
  },
];
