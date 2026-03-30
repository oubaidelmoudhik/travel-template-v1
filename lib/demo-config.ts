/**
 * Demo Configuration
 * 
 * This file provides a ready-to-use demo configuration for preview sites.
 * Use this as a starting point for your own configuration.
 * 
 * To use demo mode:
 * 1. Copy this to lib/demo-config-active.ts (gitignored)
 * 2. Update values as needed
 * 3. Update lib/config.ts to use demo config
 */

export const demoConfig = {
  /** Demo site name */
  name: "Travel Template Demo",
  
  /** Demo tagline */
  tagline: "Premium Travel Experiences",
  
  /** Demo website URL */
  url: "https://demo.traveltemplate.com",
  
  /** Demo meta description */
  description: "A premium travel booking template demo showcasing tours and camping experiences.",
  
  /** Demo author */
  author: "Template Author",
  
  /** Demo contact information */
  contact: {
    email: "demo@example.com",
    phone: "1234567890",
    whatsapp: "1234567890",
    countryCode: "1",
  },
  
  /** Demo social links */
  social: {
    instagram: "https://instagram.com/demo",
    facebook: "https://facebook.com/demo",
    tripadvisor: "https://tripadvisor.com/demo",
  },
  
  /** Demo builder credit (for showcase) */
  builder: {
    name: "Template Builder",
    url: "https://templatebuilder.com",
    credit: "Powered by Travel Template",
  },
  
  /** Demo-specific settings */
  demoMode: true,
  showBuilderCredit: true,
  
  /** Demo analytics (placeholder) */
  analytics: {
    enabled: false,
    trackingId: "",
  },
} as const;

export type DemoConfig = typeof demoConfig;

/**
 * Check if running in demo mode
 */
export function isDemoMode(): boolean {
  return demoConfig.demoMode === true;
}

/**
 * Get demo mode status message
 */
export function getDemoModeBanner(): string | null {
  if (!isDemoMode()) return null;
  
  return `
    ╔══════════════════════════════════════════════════════════╗
    ║                    DEMO MODE ACTIVE                      ║
    ║                                                          ║
    ║  This is a demonstration of the Travel Template.        ║
    ║  For production use, configure your own settings.       ║
    ║                                                          ║
    ║  See: lib/config.ts or .env.local                       ║
    ╚══════════════════════════════════════════════════════════╝
  `;
}

/**
 * Demo tour data for showcasing the template
 * Used when real data hasn't been added yet
 */
export const demoTours = [
  {
    id: "demo-tour-1",
    slug: "demo-desert-adventure",
    title: { en: "Desert Adventure Tour", es: "Tour de Aventura en el Desierto" },
    subtitle: { en: "3 Days of Exploration", es: "3 Días de Exploración" },
    duration: "3 days / 2 nights",
    price: 299,
    currency: "USD",
    rating: 4.9,
    reviews: 247,
    image: "/images/demo/desert-tour.webp",
    difficulty: "Easy" as const,
  },
  {
    id: "demo-tour-2",
    slug: "demo-mountain-expedition",
    title: { en: "Mountain Expedition", es: "Expedición a la Montaña" },
    subtitle: { en: "5 Days Adventure", es: "Aventura de 5 Días" },
    duration: "5 days / 4 nights",
    price: 499,
    currency: "USD",
    rating: 4.8,
    reviews: 156,
    image: "/images/demo/mountain-tour.webp",
    difficulty: "Medium" as const,
  },
];

/**
 * Demo camping data for showcasing the template
 */
export const demoCamping = [
  {
    id: "demo-camp-1",
    slug: "demo-desert-camp",
    title: { en: "Desert Camp Experience", es: "Experiencia de Campamento en el Desierto" },
    location: "Desert Region",
    duration: "2-3 days",
    price: 149,
    currency: "USD",
    image: "/images/demo/desert-camp.webp",
    difficulty: "Easy" as const,
    season: "All Year" as const,
  },
  {
    id: "demo-camp-2",
    slug: "demo-mountain-camp",
    title: { en: "Mountain Camp", es: "Campamento de Montaña" },
    location: "Mountain Region",
    duration: "3-4 days",
    price: 199,
    currency: "USD",
    image: "/images/demo/mountain-camp.webp",
    difficulty: "Moderate" as const,
    season: "Spring-Fall" as const,
  },
];
