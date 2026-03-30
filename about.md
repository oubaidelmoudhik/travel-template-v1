# Project Documentation: Travel Template

A premium Next.js 16 travel booking template for tours and camping experiences. This is a generic template that can be customized for any travel niche.

---

## Project Overview

### What This Project Is
A fully-featured, bilingual (English/Spanish) travel booking website template for:
- Tour operators and travel agencies
- Desert tours and multi-day adventures
- Luxury camping experiences
- Special experiences and activities

### Target Audience
- Travel agencies and tour operators looking for a template
- Adventure tour companies
- Camping and outdoor experience providers
- Any travel-related business needing a professional website

### Current State
- Fully functional Next.js 16 application
- Bilingual support (EN/ES)
- Mobile-responsive design
- Premium design aesthetic with Tailwind CSS
- No backend/database - all data is static in TypeScript files
- Configurable via environment variables

---

## Technology Stack

| Category | Technology | Version |
|----------|------------|---------|
| Framework | Next.js | 16.2.1 |
| Language | TypeScript | 5.x |
| UI | React | 19 |
| Styling | Tailwind CSS | 3.4.17 |
| Components | shadcn/ui | (new-york style) |
| Icons | Lucide React | 0.454.0 |
| Forms | react-hook-form + zod | Latest |
| i18n | Custom context-based | - |
| Dark Mode | next-themes | 0.4.6 |

---

## Project Structure

```
travel-template/
├── app/                          # Next.js App Router pages
│   ├── layout.tsx               # Root layout with fonts, metadata, providers
│   ├── page.tsx                 # Homepage
│   ├── globals.css              # Global styles + CSS variables
│   ├── about/page.tsx           # About page
│   ├── contact/page.tsx         # Contact page with form + WhatsApp integration
│   ├── tours/
│   │   ├── page.tsx             # Tours listing
│   │   └── [id]/page.tsx       # Tour detail page (dynamic)
│   └── camping/
│       ├── page.tsx             # Camping listing
│       └── [id]/page.tsx        # Camping detail page (dynamic)
│
├── components/
│   ├── ui/                      # shadcn/ui components (60+ components)
│   ├── premium-header.tsx        # Main navigation header
│   ├── premium-footer.tsx       # Footer with contact info
│   ├── premium-hero-section.tsx # Hero with search form
│   ├── premium-services-section.tsx # Services display
│   ├── premium-tours-section.tsx   # Tours grid
│   ├── camping-section.tsx      # Camping grid
│   ├── hero-slider.tsx          # Homepage image slider
│   ├── image-gallery.tsx        # Lightbox image gallery
│   ├── language-switcher.tsx    # EN/ES toggle
│   ├── header.tsx               # Alternative header (not used)
│   ├── footer.tsx               # Alternative footer (not used)
│   └── ...
│
├── contexts/
│   └── language-context.tsx     # i18n context provider
│
├── lib/
│   ├── utils.ts                 # cn() utility function
│   ├── tours-data.ts            # Tour listings data
│   ├── camping-data.ts          # Camping listings data
│   └── translations.ts          # EN/ES translation strings
│
├── hooks/                       # Custom React hooks
│
├── public/
│   ├── logo.png                 # Site logo
│   ├── favicon.ico              # Favicon
│   ├── apple-touch-icon.png      # Apple touch icon
│   ├── favicon-16x16.png        # Favicon variants
│   ├── favicon-32x32.png
│   ├── placeholder.svg          # Image placeholder
│   └── images/                  # All website images
│       ├── hero-main.webp       # Hero slider images
│       ├── slider-*.webp/jpeg
│       ├── camping-*.jpeg       # Camping category images
│       ├── luxury-*.webp/jpeg   # Tour images
│       └── gallery/             # Gallery images
│
├── tailwind.config.ts           # Tailwind configuration
├── tsconfig.json                # TypeScript configuration
├── next.config.mjs              # Next.js configuration
├── postcss.config.mjs           # PostCSS configuration
├── components.json              # shadcn/ui configuration
└── package.json                 # Dependencies
```

---

## Core Features

### 1. Homepage
- **HeroSlider**: Auto-rotating background images with manual navigation
- **PremiumServicesSection**: Display of main services (Desert Camps, Tours)
- **PremiumToursSection**: Featured tours with booking CTAs
- **CampingSection**: Camping experiences grid

### 2. Tours System
- Static data in `lib/tours-data.ts`
- 6 pre-configured tours:
  - Marrakech to Fes 3 Days
  - Fes to Marrakech 3 Days
  - Marrakech Desert 3 Days
  - Fes to Marrakech 4 Days
  - Romantic Desert Dinner
  - Desert Picnic Lunch
- Each tour includes: itinerary, included/not-included, highlights, gallery

### 3. Camping Experiences
- Static data in `lib/camping-data.ts`
- 5 pre-configured experiences:
  - Merzouga Desert Camping
  - Zagora Desert Camping
  - Paradise Valley Camping
  - Draa Valley Camping
  - Atlas Mountains Camping
- Each includes: duration, difficulty, season, activities, departure cities

### 4. Contact System
- Contact form with WhatsApp integration
- Form data sent via WhatsApp message
- Phone, email, WhatsApp, location display
- Tour interest dropdown populated from data

### 5. Internationalization (i18n)
- Custom language context (not using next-intl or react-i18next)
- Two languages: English (en) and Spanish (es)
- All strings in `lib/translations.ts`
- Language persisted to localStorage

### 6. Booking Flow
- No actual booking system - all "Book Now" buttons open WhatsApp
- WhatsApp URL: `https://wa.me/212668676975`
- Dynamic message generation with tour/contact info

---

## Key Configuration Files

### app/layout.tsx
Contains global metadata:
- Site name and description
- Open Graph (Facebook) tags
- Twitter card tags
- Canonical URLs
- Language alternatives
- Google Fonts (Inter, Playfair Display)

### tailwind.config.ts
Custom theme with:
- CSS variable-based color system
- Custom fonts (Inter for sans, Playfair Display for display)
- Custom animations
- Border radius variables

### app/globals.css
- CSS variables for light/dark themes
- Custom component classes (gradient-text, premium-shadow, glass-effect, etc.)
- Custom animations (fade-in-up, stagger-animation, floating-animation)
- Mobile-specific utilities
- Custom scrollbar styling

---

## WHAT TO CHANGE FOR TEMPLATE CONVERSION

### CRITICAL: Hardcoded Values to Centralize

The following values are hardcoded throughout the codebase and MUST be centralized for template conversion:

#### 1. Brand Information (Single Source of Truth)
**Create:** `lib/config.ts` or `lib/brand.ts`

| Current Hardcoded Value | Location(s) | Template Variable Name |
|------------------------|-------------|----------------------|
| "Morocco Travel Up" | Multiple files | `SITE_NAME` |
| "Luxury Desert Experiences" | translations.ts | `SITE_TAGLINE` |
| Website URL (https://moroccotravelup.com) | layout.tsx, metadata | `WEBSITE_URL` |
| Logo file (/logo.png) | header, footer | `LOGO_PATH` |
| Email (otouh1209@gmail.com) | contact, footer, forms | `CONTACT_EMAIL` |
| Phone (0668676975) | contact, footer | `CONTACT_PHONE` |
| WhatsApp number (212668676975) | contact, header, tours, camping | `WHATSAPP_NUMBER` |
| "DEV Agency" | footer.tsx | `BUILDER_CREDIT` |
| "https://devagency.ma" | footer.tsx | `BUILDER_URL` |

#### 2. Contact Information
**Files affected:**
- `app/contact/page.tsx` (lines 68, 113, 131, 151)
- `app/tours/[id]/page.tsx` (lines 21, 25, 208, 213, 219)
- `app/camping/[id]/page.tsx` (lines 22, 26, 208, 212, 218)
- `components/premium-header.tsx` (line 25)
- `components/premium-footer.tsx` (lines 127, 137, 169)
- `components/hero-slider.tsx` (line 122)
- `components/premium-tours-section.tsx` (lines 16, 20)
- `components/camping-section.tsx` (lines 29, 33)

#### 3. Site Metadata
**File:** `app/layout.tsx`
```typescript
// CURRENT
metadataBase: new URL("https://moroccotravelup.com"),
metadata.title: "Morocco Travel Up - ...",
metadata.description: "Experience the magic of Morocco..."
// etc.
```

**Recommendation:** Move to `lib/config.ts`:
```typescript
export const siteConfig = {
  name: "Your Travel Company",
  tagline: "Your Tagline",
  url: "https://yourdomain.com",
  description: "Your description...",
  author: "Your Name",
  contact: {
    email: "contact@example.com",
    phone: "1234567890",
    whatsapp: "1234567890", // Without + sign
    countryCode: "1" // For WhatsApp URL
  },
  social: {
    instagram: "...",
    facebook: "...",
    tripadvisor: "..."
  }
}
```

#### 4. Tour/Camping Data
**Files:** `lib/tours-data.ts`, `lib/camping-data.ts`

**Recommendation:** Keep data files but make them more generic:
- Remove Morocco-specific content
- Add placeholder structure
- Create generator functions for easy customization

#### 5. Translations
**File:** `lib/translations.ts`

**Recommendation:** Expand languages array and allow dynamic language additions.

#### 6. Images
**Directory:** `public/images/`

**Recommendation:**
- Replace Morocco-specific images with placeholders
- Document image requirements:
  - Hero slider: 4 images (1600x900 recommended)
  - Tour images: Multiple per tour (1200x800 recommended)
  - Camping images: Multiple per experience
  - Gallery images: Various sizes
  - Logo: PNG with transparency (200x200 recommended)

#### 7. Color Scheme
**File:** `app/globals.css`

Current theme uses amber/orange primary with custom gradients:
- Primary: amber-600 to orange-600 gradient
- Accent: green for camping, blue for forms
- Text: gray-700, gray-600, gray-800

**Recommendation:** Define CSS variables:
```css
:root {
  --color-primary: #d97706; /* amber-600 */
  --color-primary-dark: #b45309;
  --color-secondary: #059669; /* emerald-600 */
  --color-accent: #2563eb; /* blue-600 */
  --color-background: #ffffff;
  --color-text: #374151;
}
```

#### 8. Fonts
**File:** `app/layout.tsx`
```typescript
// Current
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ ... });
```

**Recommendation:** Move to config:
```typescript
const FONT_CONFIG = {
  primary: { family: "Inter", weights: [...] },
  display: { family: "Playfair_Display", weights: [...] }
}
```

---

## Template Architecture Recommendations

### 1. Create Central Configuration
```
lib/
├── config.ts          # All brand/business settings
├── tours-data.ts      # Tour listings
├── camping-data.ts    # Camping listings
├── translations.ts    # i18n strings
└── theme.ts          # Colors, fonts, styling
```

### 2. Create Reusable Components
```
components/
├── booking/
│   ├── book-button.tsx      # WhatsApp booking button
│   ├── contact-card.tsx     # Contact info card
│   └── booking-sidebar.tsx  # Tour/camping booking form
├── tours/
│   ├── tour-card.tsx        # Single tour card
│   ├── tour-list.tsx        # Tours grid
│   └── tour-detail.tsx      # Tour detail layout
├── camping/
│   ├── camping-card.tsx
│   ├── camping-list.tsx
│   └── camping-detail.tsx
└── common/
    ├── header.tsx
    ├── footer.tsx
    └── language-switcher.tsx
```

### 3. Environment Variables
Create `.env.example`:
```bash
NEXT_PUBLIC_SITE_NAME="Your Travel Company"
NEXT_PUBLIC_SITE_URL="https://yourdomain.com"
NEXT_PUBLIC_CONTACT_EMAIL="contact@example.com"
NEXT_PUBLIC_CONTACT_PHONE="1234567890"
NEXT_PUBLIC_WHATSAPP_NUMBER="1234567890"
```

### 4. Component Props Patterns
```typescript
interface TourCardProps {
  tour: Tour
  variant?: "default" | "featured" | "compact"
  showBookButton?: boolean
}

// Use config for WhatsApp URLs
const BOOKING_URL = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`
```

---

## Step-by-Step Template Conversion Guide

### Phase 1: Centralize Configuration
1. Create `lib/config.ts` with all brand settings
2. Replace all hardcoded values with imports from config
3. Create TypeScript interfaces for type safety

### Phase 2: Refactor Components
1. Extract booking logic into reusable components
2. Create tour/camping card components
3. Make header/footer more configurable

### Phase 3: Data Structure
1. Consider moving static data to JSON files
2. Add example data that works for any travel niche
3. Document the data schema thoroughly

### Phase 4: Styling System
1. Use CSS variables for all colors
2. Make gradient colors configurable
3. Document Tailwind customization options

### Phase 5: Documentation
1. Update README with setup instructions
2. Document configuration options
3. Add example of customization

---

## Image Requirements Summary

| Purpose | Recommended Size | Format | Count |
|---------|-----------------|--------|-------|
| Logo | 200x200px | PNG (transparent) | 1 |
| Hero Slider | 1920x1080px | WebP | 4+ |
| Tour Card | 800x600px | WebP/JPEG | 1 per tour |
| Tour Gallery | 1200x800px | WebP/JPEG | 5-10 per tour |
| Camping Card | 800x600px | WebP/JPEG | 1 per experience |
| Camping Gallery | 1200x800px | WebP/JPEG | 5-10 per experience |
| Favicon | 16x16, 32x32 | PNG | 2 |
| Apple Touch | 180x180 | PNG | 1 |

---

## Form Integration Points

### Contact Form (app/contact/page.tsx)
Currently sends data via WhatsApp. For template, consider:
1. Keep WhatsApp as default
2. Add email option (form endpoint)
3. Add webhook option (Zapier, Make)
4. Add CRM integration option

### Booking Sidebar (Tour/Camping Detail Pages)
Similar options:
- WhatsApp (current default)
- Email notification
- Webhook to external system

---

## SEO Considerations

### Current Implementation
- Comprehensive metadata in `app/layout.tsx`
- Open Graph tags
- Twitter cards
- Canonical URLs
- Language alternates

### Template Recommendations
1. Make metadata configurable
2. Add JSON-LD structured data options
3. Include sitemap generation
4. Add robots.txt configuration

---

## Accessibility Features

### Current Implementation
- Semantic HTML (using shadcn/ui components)
- Keyboard navigation support (image gallery)
- Alt text for all images
- Color contrast (mostly accessible)

### Template Recommendations
1. Document accessibility requirements
2. Ensure all interactive elements are focusable
3. Add ARIA labels where needed

---

## Performance Considerations

### Current State
- Images served without optimization (unoptimized: true in next.config.mjs)
- No lazy loading configuration visible
- No caching strategy

### Recommendations for Template
1. Enable Next.js image optimization
2. Add blur placeholder support
3. Document recommended image formats
4. Consider adding CDN configuration

---

## Deployment Information

### Current Deployment
- Designed for Vercel deployment
- Static export possible (no server-side features used)
- Build command: `npm run build`
- Output directory: `.next/`

### Template Documentation Should Include
1. Vercel deployment steps
2. Netlify deployment steps
3. Static export configuration
4. Environment variable setup

---

## Support for Agentic AI

When customizing this template, an AI agent should be able to:

1. **Change Business Info**: Edit `lib/config.ts`
2. **Add Tours**: Edit `lib/tours-data.ts` following existing schema
3. **Add Camping**: Edit `lib/camping-data.ts` following existing schema
4. **Change Colors**: Edit CSS variables in `globals.css`
5. **Add Languages**: Extend `lib/translations.ts`
6. **Customize Content**: Replace text in translations and data files
7. **Add Images**: Place in `public/images/` and reference in data files

All changes should be type-safe with TypeScript interfaces defined in data files.
