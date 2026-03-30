/**
 * =============================================================================
 * DATA CONFIGURATION FOR AI AGENTS
 * =============================================================================
 * 
 * HOW TO ADD A NEW CAMPING EXPERIENCE:
 * 1. Copy an existing experience object and change the 'id' and 'slug'
 * 2. Update image paths to match files in public/images/camping/
 * 3. Fill in all required fields (title, location, duration, etc.)
 * 4. For bilingual support, provide both 'en' and 'es' translations
 * 
 * IMAGE REQUIREMENTS:
 * - Main image: /images/camping/camping-[id]-main.webp (800x600 recommended)
 * - Gallery: /images/camping/camping-[id]-[1-10].webp (1200x800 recommended)
 * 
 * DIFFICULTY LEVELS:
 * - Easy: No special fitness required, suitable for beginners
 * - Moderate: Basic fitness helpful, some walking/hiking
 * - Challenging: Good fitness required, strenuous activities
 * 
 * SEASONS:
 * - "All Year" - Available every season
 * - "Spring-Fall" - Best during spring and fall months
 * - "Summer" - Best during summer months
 * - "Winter" - Best during winter months
 * =============================================================================
 */

/**
 * Represents a camping/adventure experience offered by the travel company
 */
export interface CampingExperience {
  /** Unique identifier for the experience (kebab-case, e.g., "desert-oasis-camp") */
  id: string;
  /** URL-friendly slug */
  slug: string;
  /** Display title of the camping experience (bilingual) */
  title: {
    en: string;
    es: string;
  };
  /** Location name where camping takes place */
  location: string;
  /** Duration string (e.g., "2-3 days", "1 night") */
  duration: string;
  /** Suggested starting price (buyers should contact for exact pricing) */
  price: number;
  /** Currency code */
  currency: string;
  /** Path to main camping image */
  image: string;
  /** Array of gallery image paths */
  gallery?: string[];
  /** List of activities included (bilingual) */
  activities: {
    en: string[];
    es: string[];
  };
  /** Description of what makes this experience special */
  whySpecial: {
    en: string;
    es: string;
  };
  /** Target audience for this experience */
  bestFor: {
    en: string;
    es: string;
  };
  /** Difficulty level */
  difficulty: "Easy" | "Moderate" | "Challenging";
  /** Best season(s) to visit */
  season: "All Year" | "Spring-Fall" | "Summer" | "Winter";
  /** List of departure cities/points */
  departureCities: string[];
}

/**
 * Example camping experiences data - 3 curated experiences demonstrating different types
 * 
 * VARIETY GUIDE:
 * - Experience 1: Desert overnight (Easy, popular)
 * - Experience 2: Mountain camping (Moderate, adventurous)
 * - Experience 3: Extended expedition (Challenging, premium)
 */
export const campingExperiences: CampingExperience[] = [
  {
    id: "desert-oasis-camp",
    slug: "desert-oasis-camp",
    title: {
      en: "Desert Oasis Camp",
      es: "Campamento Oasis del Desierto",
    },
    location: "[Desert Region]",
    duration: "2-3 days",
    price: 149,
    currency: "USD",
    image: "/images/camping/desert-oasis-camp-main.webp",
    gallery: [
      "/images/camping/desert-oasis-camp-1.webp",
      "/images/camping/desert-oasis-camp-2.webp",
      "/images/camping/desert-oasis-camp-3.webp",
      "/images/camping/desert-oasis-camp-4.webp",
    ],
    activities: {
      en: [
        "Sunset camel ride through golden dunes",
        "Traditional dinner around the campfire",
        "Overnight in traditional or luxury tents",
        "Live traditional music under the stars",
        "Sunrise viewing over the dunes",
        "Sandboarding adventure",
      ],
      es: [
        "Paseo en camello al atardecer por las dunas doradas",
        "Cena tradicional alrededor de la fogata",
        "Noche en tiendas tradicionales o de lujo",
        "Música tradicional en vivo bajo las estrellas",
        "Vista del amanecer sobre las dunas",
        "Aventura de sandboarding",
      ],
    },
    whySpecial: {
      en: "A complete desert immersion experience, perfect for those seeking peace, adventure, and authentic cultural connection with the magic of the night sky.",
      es: "Una experiencia completa de inmersión en el desierto, perfecta para quienes buscan paz, aventura y conexión cultural auténtica con la magia del cielo nocturno.",
    },
    bestFor: {
      en: "Adventure seekers, couples, and anyone wanting the ultimate desert experience",
      es: "Buscadores de aventuras, parejas y cualquier persona que quiera la experiencia definitiva del desierto",
    },
    difficulty: "Easy",
    season: "All Year",
    departureCities: ["[City A]", "[City B]"],
  },
  {
    id: "mountain-retreat-camp",
    slug: "mountain-retreat-camp",
    title: {
      en: "Mountain Retreat Camp",
      es: "Campamento de Retreat de Montaña",
    },
    location: "[Mountain Range]",
    duration: "2-4 days",
    price: 199,
    currency: "USD",
    image: "/images/camping/mountain-retreat-camp-main.webp",
    gallery: [
      "/images/camping/mountain-retreat-camp-1.webp",
      "/images/camping/mountain-retreat-camp-2.webp",
      "/images/camping/mountain-retreat-camp-3.webp",
    ],
    activities: {
      en: [
        "Guided hiking through mountain trails",
        "Traditional mountain village visit",
        "Overnight camping at scenic viewpoints",
        "Stargazing at high altitude",
        "Traditional mountain cuisine",
        "Nature photography sessions",
      ],
      es: [
        "Senderismo guiado por senderos de montaña",
        "Visita a pueblo tradicional de montaña",
        "Camping nocturno en miradores escénicos",
        "Observación de estrellas en alta altitud",
        "Cocina tradicional de montaña",
        "Sesiones de fotografía de naturaleza",
      ],
    },
    whySpecial: {
      en: "Escape to pristine mountain wilderness with breathtaking views, authentic local culture, and the tranquility of nature away from the crowds.",
      es: "Escápate a la selva montaña prístina con vistas impresionantes, cultura local auténtica y la tranquilidad de la naturaleza alejada de las multitudes.",
    },
    bestFor: {
      en: "Nature lovers, hikers, photographers, and those seeking a refreshing mountain escape",
      es: "Amantes de la naturaleza, excursionistas, fotógrafos y quienes buscan un escape refrescante de montaña",
    },
    difficulty: "Moderate",
    season: "Spring-Fall",
    departureCities: ["[City A]", "[Mountain Village]"],
  },
  {
    id: "premium-expedition-camp",
    slug: "premium-expedition-camp",
    title: {
      en: "Premium Expedition Camp",
      es: "Campamento de Expedición Premium",
    },
    location: "[Remote Wilderness]",
    duration: "5-7 days",
    price: 599,
    currency: "USD",
    image: "/images/camping/premium-expedition-camp-main.webp",
    gallery: [
      "/images/camping/premium-expedition-camp-1.webp",
      "/images/camping/premium-expedition-camp-2.webp",
      "/images/camping/premium-expedition-camp-3.webp",
      "/images/camping/premium-expedition-camp-4.webp",
      "/images/camping/premium-expedition-camp-5.webp",
    ],
    activities: {
      en: [
        "Multi-day expedition through diverse terrain",
        "Summit attempt at scenic peak",
        "Wildlife spotting and nature treks",
        "Luxury base camp accommodation",
        "Professional photography guide",
        "Traditional cultural exchanges",
        "Gourmet outdoor dining",
      ],
      es: [
        "Expedición de múltiples días por terreno diverso",
        "Intento de cumbre en pico escénico",
        "Avistamiento de vida silvestre y caminatas",
        "Alojamiento en campamento base de lujo",
        "Guía fotográfico profesional",
        "Intercambios culturales tradicionales",
        "Gastronomía gourmet al aire libre",
      ],
    },
    whySpecial: {
      en: "The ultimate adventure experience combining multiple environments, premium comfort, expert guides, and unforgettable moments in the heart of untouched wilderness.",
      es: "La experiencia de aventura definitiva que combina múltiples entornos, comodidad premium, guías expertos y momentos inolvidables en el corazón de la naturaleza prístina.",
    },
    bestFor: {
      en: "Experienced adventurers, serious hikers, and those celebrating special occasions in extraordinary settings",
      es: "Aventureros experimentados, excursionistas serios y quienes celebran ocasiones especiales en entornos extraordinarios",
    },
    difficulty: "Challenging",
    season: "Spring-Fall",
    departureCities: ["[City Hub]"],
  },
];
