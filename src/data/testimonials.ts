export interface Testimonial {
  id: string;
  author: string;
  roleOrTrip: string;
  quote: string;
}

/**
 * Only genuine customer reviews provided directly by Star Cab's should be added here.
 * Per project requirements, the Testimonials section remains hidden until verified
 * customer reviews are supplied by the business owner.
 */
export const VERIFIED_TESTIMONIALS: Testimonial[] = [];
