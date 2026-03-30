/**
 * =============================================================================
 * DATA CONFIGURATION FOR AI AGENTS
 * =============================================================================
 * 
 * HOW TO ADD A NEW TOUR:
 * 1. Copy an existing tour object and change the 'id' and 'slug'
 * 2. Update image paths to match files in public/images/tours/
 * 3. Fill in all required fields (title, subtitle, duration, etc.)
 * 4. For bilingual support, provide both 'en' and 'es' translations
 * 
 * IMAGE REQUIREMENTS:
 * - Main image: /images/tours/tour-[id]-main.webp (800x600 recommended)
 * - Gallery: /images/tours/tour-[id]-[1-10].webp (1200x800 recommended)
 * 
 * DIFFICULTY LEVELS:
 * - Easy: Relaxed pace, suitable for most fitness levels
 * - Medium: Moderate activity, some hiking/walking
 * - Hard: Challenging physical activities, good fitness required
 * =============================================================================
 */

/**
 * Represents a single day in a tour itinerary
 */
export interface ItineraryItem {
  day: number;
  title: string;
  description: string;
  highlights: string[];
}

/**
 * Represents a tour package offered by the travel company
 */
export interface Tour {
  /** Unique identifier for the tour (kebab-case, e.g., "classic-desert-tour") */
  id: string;
  /** URL-friendly slug for the tour */
  slug: string;
  /** Display title of the tour (bilingual) */
  title: {
    en: string;
    es: string;
  };
  /** Brief subtitle/tagline for the tour */
  subtitle: {
    en: string;
    es: string;
  };
  /** Duration string (e.g., "3 days / 2 nights") */
  duration: string;
  /** Suggested starting price (buyers should contact for exact pricing) */
  price: number;
  /** Currency code */
  currency: string;
  /** Average rating (1-5) */
  rating: number;
  /** Number of reviews */
  reviews: number;
  /** Path to main tour image */
  image: string;
  /** Array of gallery image paths */
  gallery: string[];
  /** Day-by-day itinerary */
  itinerary: ItineraryItem[];
  /** List of what's included in the tour */
  included: string[];
  /** List of what's NOT included in the tour */
  excluded: string[];
  /** Key highlights/benefits of the tour */
  highlights: string[];
  /** Difficulty level of the tour */
  difficulty: "Easy" | "Medium" | "Hard";
}

/**
 * Example tours data - 3 curated experiences demonstrating different tour types
 * 
 * VARIETY GUIDE:
 * - Tour 1: Classic multi-day journey (3 days)
 * - Tour 2: Short immersive experience (half-day to 1 day)
 * - Tour 3: Extended luxury adventure (4+ days)
 */
export const tours: Tour[] = [
  {
    id: "classic-desert-tour",
    slug: "classic-desert-tour",
    title: {
      en: "Classic Desert Tour",
      es: "Tour Clásico del Desierto",
    },
    subtitle: {
      en: "3 Days of Adventure",
      es: "3 Días de Aventura",
    },
    duration: "3 days / 2 nights",
    price: 299,
    currency: "USD",
    rating: 4.9,
    reviews: 247,
    image: "/images/tours/classic-desert-tour-main.webp",
    gallery: [
      "/images/tours/classic-desert-tour-1.webp",
      "/images/tours/classic-desert-tour-2.webp",
      "/images/tours/classic-desert-tour-3.webp",
      "/images/tours/classic-desert-tour-4.webp",
      "/images/tours/classic-desert-tour-5.webp",
    ],
    itinerary: [
      {
        day: 1,
        title: "Mountain Pass & Ancient City",
        description: "Depart from City A via the scenic mountain pass through the High Mountain range. Visit the famous UNESCO-listed ancient city with its traditional markets and historic architecture. Continue to the desert gateway town.",
        highlights: [
          "Scenic mountain pass through High Mountain range",
          "UNESCO World Heritage site visit",
          "Traditional local lunch",
          "Arrival at desert gateway by evening",
        ],
      },
      {
        day: 2,
        title: "Desert Exploration",
        description: "Early morning departure into the golden sand dunes. Enjoy a camel trek at sunset across the dramatic landscape. Experience traditional hospitality with dinner under the stars and live cultural performance.",
        highlights: [
          "Sunrise over the golden dunes",
          "Camel trek through Erg Dunes",
          "Traditional desert camp dinner",
          "Stargazing experience",
        ],
      },
      {
        day: 3,
        title: "Oasis & Cedar Forest",
        description: "Sunrise viewing over the dunes followed by breakfast. Journey through the lush oasis valley and ancient cedar forest. Spot wildlife in their natural habitat before arriving at the final destination.",
        highlights: [
          "Dawn desert scenery",
          "Oasis valley exploration",
          "Wildlife spotting opportunity",
          "Scenic mountain views",
        ],
      },
    ],
    included: [
      "Air-conditioned transportation with English-speaking guide",
      "2 nights accommodation (hotel + desert camp)",
      "2 breakfasts and 2 dinners",
      "Camel trek at sunset and sunrise",
      "Traditional music evening",
      "Sandboarding experience",
      "All camping equipment",
    ],
    excluded: [
      "Lunches and beverages",
      "Entrance fees to optional attractions",
      "Tips and personal expenses",
      "Travel insurance",
    ],
    highlights: [
      "Small groups (max 10 people) for intimate experience",
      "English-speaking guide with local expertise",
      "Comfortable accommodation mix of hotel and luxury camp",
      "Fully organized with all logistics handled",
    ],
    difficulty: "Easy",
  },
  {
    id: "sunset-oasis-experience",
    slug: "sunset-oasis-experience",
    title: {
      en: "Sunset Oasis Experience",
      es: "Experiencia del Oasis al Atardecer",
    },
    subtitle: {
      en: "Half-Day Adventure",
      es: "Aventura de Medio Día",
    },
    duration: "4-5 hours",
    price: 89,
    currency: "USD",
    rating: 4.8,
    reviews: 156,
    image: "/images/tours/sunset-oasis-experience-main.webp",
    gallery: [
      "/images/tours/sunset-oasis-experience-1.webp",
      "/images/tours/sunset-oasis-experience-2.webp",
      "/images/tours/sunset-oasis-experience-3.webp",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Desert Journey",
        description: "Meet your guide at the pickup point. Journey into the golden landscape as the afternoon sun casts long shadows across the terrain. Arrive at the scenic location just before sunset.",
        highlights: [
          "Convenient hotel pickup",
          "Scenic desert drive",
          "Professional photography opportunities",
          "Traditional welcome refreshments",
        ],
      },
      {
        day: 1,
        title: "Sunset Experience & Return",
        description: "Watch the magical sunset over the dunes with hundreds of flickering candles. Enjoy a private traditional dinner with local delicacies. Return to the city under a blanket of stars.",
        highlights: [
          "Candlelit sunset viewing",
          "Private traditional dinner for two",
          "Stargazing session",
          "Complimentary mint tea and pastries",
        ],
      },
    ],
    included: [
      "Round-trip transportation from central pickup points",
      "Traditional setup with candles and lighting",
      "Private candlelit dinner for two",
      "Traditional carpets and seating",
      "Complimentary mint tea and pastries",
      "Professional photographer for memorable photos",
      "Stargazing session",
    ],
    excluded: [
      "Alcoholic beverages",
      "Personal expenses and tips",
      "Additional photography services",
      "Transportation from other cities",
    ],
    highlights: [
      "Most romantic sunset experience available",
      "Professional candlelit setup with hundreds of candles",
      "Private intimate dinner under the stars",
      "Perfect for proposals, anniversaries, and special occasions",
    ],
    difficulty: "Easy",
  },
  {
    id: "premium-mountain-adventure",
    slug: "premium-mountain-adventure",
    title: {
      en: "Premium Mountain Adventure",
      es: "Aventura Premium de Montaña",
    },
    subtitle: {
      en: "7-Day Expedition",
      es: "Expedición de 7 Días",
    },
    duration: "7 days / 6 nights",
    price: 899,
    currency: "USD",
    rating: 5.0,
    reviews: 89,
    image: "/images/tours/premium-mountain-adventure-main.webp",
    gallery: [
      "/images/tours/premium-mountain-adventure-1.webp",
      "/images/tours/premium-mountain-adventure-2.webp",
      "/images/tours/premium-mountain-adventure-3.webp",
      "/images/tours/premium-mountain-adventure-4.webp",
      "/images/tours/premium-mountain-adventure-5.webp",
      "/images/tours/premium-mountain-adventure-6.webp",
      "/images/tours/premium-mountain-adventure-7.webp",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & City Exploration",
        description: "Welcome to the starting city. Meet your guide and fellow adventurers. Evening welcome dinner with orientation briefing about the week ahead.",
        highlights: [
          "Airport pickup included",
          "Welcome dinner with local cuisine",
          "Trip briefing and gear check",
          "Overnight in premium city hotel",
        ],
      },
      {
        day: 2,
        title: "Mountain Valley Trek",
        description: "Early departure to the mountain valleys. Begin your trek through ancient villages and terraced fields. Lunch with a local family. Evening at mountain lodge.",
        highlights: [
          "Expert mountain guide",
          "Traditional village visit",
          "Local family lunch experience",
          "Mountain lodge accommodation",
        ],
      },
      {
        day: 3,
        title: "High Pass Crossing",
        description: "The highlight day - cross the high mountain pass with panoramic views. Spot eagles and mountain wildlife. Descend to the alpine lake for camping.",
        highlights: [
          "High altitude mountain crossing",
          "360-degree panoramic views",
          "Alpine lake camping",
          "Wildlife spotting opportunity",
        ],
      },
      {
        day: 4,
        title: "Desert Edge Exploration",
        description: "Descend from the mountains to the desert edge. Explore ancient kasbahs and palm oases. Evening at luxury desert camp.",
        highlights: [
          "Ancient architecture visits",
          "Palm oasis exploration",
          "Luxury desert camp experience",
          "Traditional music evening",
        ],
      },
      {
        day: 5,
        title: "Desert Activities",
        description: "Full day in the golden dunes. Camel trek, sandboarding, and desert photography. Sunset viewing from the highest dune. Gala dinner under the stars.",
        highlights: [
          "Extended camel trek experience",
          "Sandboarding adventure",
          "Professional photography session",
          "Gala dinner with entertainment",
        ],
      },
      {
        day: 6,
        title: "Oasis & Valley Return",
        description: "Morning in the desert followed by journey through the date palm valley. Visit traditional workshops. Return to the starting city for final night.",
        highlights: [
          "Date palm valley walk",
          "Artisan workshop visits",
          "Traditional craft shopping opportunity",
          "Farewell dinner celebration",
        ],
      },
      {
        day: 7,
        title: "Departure Day",
        description: "Morning at leisure for final shopping or sightseeing. Optional visit to local markets. Airport transfer for departure.",
        highlights: [
          "Free time for last-minute exploration",
          "Traditional market visit",
          "Airport transfer included",
          "Souvenir shopping assistance",
        ],
      },
    ],
    included: [
      "Airport arrival and departure transfers",
      "6 nights accommodation (hotels + premium camps)",
      "All meals during the expedition",
      "Expert English-speaking guide throughout",
      "All activities and entrance fees",
      "Quality camping equipment",
      "Mule support for luggage",
      "Emergency support and backup vehicle",
    ],
    excluded: [
      "International flights",
      "Personal travel insurance (required)",
      "Some meals in cities",
      "Tips for guides and muleteers",
      "Personal expenses and souvenirs",
    ],
    highlights: [
      "Premium all-inclusive experience",
      "Expert guides with mountain and desert expertise",
      "Luxury accommodation throughout",
      "Small group (max 8) for personalized service",
      "Combination of mountains and desert",
    ],
    difficulty: "Medium",
  },
];
