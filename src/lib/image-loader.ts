import type { ImageLoaderProps } from "next/image";

const RESPONSIVE_1024_AND_640 = new Set([
  "hero-1",
  "self-drive",
  "wedding-luxury",
  "fleet-innova-crysta",
  "interior-luxury",
  "fleet-dzire",
  "luxury-mercedes",
  "luxury-bmw",
  "luxury-bentley",
  "fleet-luxury-bus",
]);

const RESPONSIVE_640_ONLY = new Set([
  "fleet-tempo",
  "luxury-jaguar-xjl",
]);

/**
 * Custom Next.js Image loader that serves pre-optimized local WebP variants
 * directly from Vercel's static CDN, completely bypassing /_next/image
 * runtime image transformations while preserving responsive srcset widths.
 */
export default function staticResponsiveImageLoader({
  src,
  width,
}: ImageLoaderProps): string {
  if (!src.startsWith("/images/") || !src.endsWith(".webp")) {
    return src;
  }

  const base = src.slice("/images/".length, -".webp".length);

  if (RESPONSIVE_1024_AND_640.has(base)) {
    if (width <= 640) return `/images/${base}-640w.webp`;
    if (width <= 1024) return `/images/${base}-1024w.webp`;
    return src;
  }

  if (RESPONSIVE_640_ONLY.has(base) && width <= 640) {
    return `/images/${base}-640w.webp`;
  }

  return src;
}
