export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: "how-to-book",
    question: "How can I book a vehicle?",
    answer:
      "You can submit your trip details through our Booking Enquiry Form to generate a structured WhatsApp message directly to Star Cab's, or call us directly at +91 98665 96584. All bookings are subject to vehicle availability and direct confirmation by Star Cab's.",
  },
  {
    id: "self-drive",
    question: "Do you provide self-drive cars?",
    answer:
      "Yes, Star Cab's offers self-drive car rental services. Because not every vehicle in the fleet is allocated for self-drive, please contact us directly on +91 70139 62181 or via WhatsApp to confirm vehicle eligibility, required identification documents, deposit requirements, and rental terms.",
  },
  {
    id: "luxury-cars",
    question: "What types of luxury cars are available?",
    answer:
      "Our premium luxury fleet includes BMW, Audi, Jaguar XF, Jaguar XJL, Mercedes-Benz, and Bentley, alongside the Toyota Fortuner SUV. Please reach out to confirm exact model availability for your preferred travel dates.",
  },
  {
    id: "outstation-trips",
    question: "Can I book a vehicle for an outstation trip?",
    answer:
      "Yes. We provide sedans, SUVs, MPVs, Tempo Travellers, and luxury buses for outstation travel across Telangana and beyond. Contact our team with your itinerary, dates, and passenger count for availability and tariff details.",
  },
  {
    id: "weddings",
    question: "Do you provide transportation for weddings?",
    answer:
      "Yes. We offer luxury cars such as BMW, Audi, Mercedes-Benz, Jaguar, Bentley, and Toyota Fortuner for bridal and VIP arrivals, as well as Tempo Travellers and 21+1 to 50-seater luxury buses for wedding guest transportation.",
  },
  {
    id: "max-capacity",
    question: "What is the maximum seating capacity available?",
    answer:
      "Our fleet spans from 5-seater sedans all the way up to 50-seater luxury buses, including 12+1 and 16+1 Tempo Travellers and 21+1, 27+1, 40-seater, and 50-seater coaches.",
  },
  {
    id: "rental-prices",
    question: "How can I check rental prices?",
    answer:
      "Pricing varies based on vehicle selection, travel dates, trip type, duration, and distance. Please call +91 70139 62181 or send a WhatsApp enquiry with your journey details for accurate pricing and availability.",
  },
  {
    id: "location",
    question: "Where is Star Cab's located?",
    answer:
      "Star Cab's is based in Alwal, Hyderabad, with our office at Plot No. 25, Banjara Village Colony, Risalabazar, Secunderabad – 500010, Telangana.",
  },
];
