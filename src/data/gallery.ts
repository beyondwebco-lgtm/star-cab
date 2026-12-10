export type GalleryCategory =
  | "All"
  | "Luxury Exteriors"
  | "Luxury Interiors"
  | "SUVs & Sedans"
  | "Group & Coaches";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  aspect: "landscape" | "portrait" | "wide";
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-hero-1",
    src: "/images/hero-1.webp",
    alt: "Representative luxury executive sedan exterior at twilight arrival",
    title: "Flagship Executive Arrival",
    category: "Luxury Exteriors",
    aspect: "wide",
  },
  {
    id: "gal-luxury-int",
    src: "/images/interior-luxury.webp",
    alt: "Representative stitched leather rear cabin interior of a luxury chauffeur vehicle",
    title: "Bespoke Rear Executive Cabin",
    category: "Luxury Interiors",
    aspect: "landscape",
  },
  {
    id: "gal-bentley",
    src: "/images/luxury-bentley.webp",
    alt: "Representative black Bentley ultra-luxury grand tourer exterior",
    title: "Grand Heritage Arrival — Bentley",
    category: "Luxury Exteriors",
    aspect: "landscape",
  },
  {
    id: "gal-fortuner",
    src: "/images/fleet-fortuner.webp",
    alt: "Representative white Toyota Fortuner SUV exterior",
    title: "Toyota Fortuner — Executive SUV",
    category: "SUVs & Sedans",
    aspect: "landscape",
  },
  {
    id: "gal-bmw",
    src: "/images/luxury-bmw.webp",
    alt: "Representative black BMW executive luxury sedan in studio lighting",
    title: "BMW — Executive Presence",
    category: "Luxury Exteriors",
    aspect: "landscape",
  },
  {
    id: "gal-mercedes",
    src: "/images/luxury-mercedes.webp",
    alt: "Representative obsidian black Mercedes-Benz luxury sedan exterior",
    title: "Mercedes-Benz — Chauffeur Standard",
    category: "Luxury Exteriors",
    aspect: "landscape",
  },
  {
    id: "gal-wedding",
    src: "/images/wedding-luxury.webp",
    alt: "Representative wedding luxury car outside heritage venue at twilight",
    title: "Wedding & Milestone Transport",
    category: "Luxury Exteriors",
    aspect: "landscape",
  },
  {
    id: "gal-crysta",
    src: "/images/fleet-innova-crysta.webp",
    alt: "Representative Toyota Innova Crysta MPV exterior",
    title: "Toyota Innova Crysta — Highway MPV",
    category: "SUVs & Sedans",
    aspect: "landscape",
  },
  {
    id: "gal-tempo",
    src: "/images/fleet-tempo.webp",
    alt: "Representative Tempo Traveller exterior for 12+1 and 16+1 group tours",
    title: "Tempo Traveller — Group Mobility",
    category: "Group & Coaches",
    aspect: "landscape",
  },
  {
    id: "gal-bus-ext",
    src: "/images/fleet-luxury-bus.webp",
    alt: "Representative 40-to-50-seater luxury touring bus exterior",
    title: "40 & 50-Seater Luxury Coach",
    category: "Group & Coaches",
    aspect: "wide",
  },
  {
    id: "gal-dzire",
    src: "/images/fleet-dzire.webp",
    alt: "Representative pearl white Maruti Suzuki Swift Dzire sedan",
    title: "Maruti Suzuki Swift Dzire",
    category: "SUVs & Sedans",
    aspect: "landscape",
  },
  {
    id: "gal-self-drive",
    src: "/images/self-drive.webp",
    alt: "Representative self-drive rental car on a scenic morning road",
    title: "Self-Drive — Your Journey, Your Rules",
    category: "SUVs & Sedans",
    aspect: "landscape",
  },
];
