# Component Guide

This document provides comprehensive documentation for all reusable components in the Travel Template.

---

## Table of Contents

1. [Booking Components](#booking-components)
   - [BookButton](#bookbutton-component)
   - [ContactCard](#contactcard-component)
   - [BookingSidebar](#bookingsidebar-component)
2. [Tour Components](#tour-components)
   - [TourCard](#tourcard-component)
   - [TourList](#tourlist-component)
   - [TourDetail](#tourdetail-component)
3. [Camping Components](#camping-components)
   - [CampingCard](#campingcard-component)
   - [CampingList](#campinglist-component)
   - [CampingDetail](#campingdetail-component)
4. [Common Components](#common-components)
   - [Header](#header-component)
   - [Footer](#footer-component)
   - [LanguageSwitcher](#languageswitcher-component)
5. [Booking Configuration](#booking-configuration)
6. [Customization Guide](#customization-guide)

---

## Booking Components

### BookButton Component

A reusable booking button that opens WhatsApp with a pre-filled message.

#### Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `tourName` | `string` | Yes | - | Name of the tour/experience |
| `tourId` | `string` | Yes | - | Unique identifier |
| `variant` | `"default" \| "featured" \| "compact"` | No | `"default"` | Visual style variant |
| `className` | `string` | No | - | Additional CSS classes |

#### Usage

```tsx
import { BookButton } from "@/components/booking/book-button"

// Default variant
<BookButton tourName="Desert Adventure" tourId="desert-001" />

// Featured variant (larger, more prominent)
<BookButton tourName="Desert Adventure" tourId="desert-001" variant="featured" />

// Compact variant (smaller, for inline use)
<BookButton tourName="Desert Adventure" tourId="desert-001" variant="compact" />
```

#### Customization

To change the button style, edit `components/booking/book-button.tsx` or pass custom `className`.

---

### ContactCard Component

A reusable contact information card displaying email, phone, WhatsApp, and location.

#### Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `variant` | `"default" \| "compact"` | No | `"default"` | Visual style |
| `showPhone` | `boolean` | No | `true` | Show phone number |
| `showEmail` | `boolean` | No | `true` | Show email |
| `showWhatsApp` | `boolean` | No | `true` | Show WhatsApp |
| `showLocation` | `boolean` | No | `false` | Show location |
| `className` | `string` | No | - | Additional CSS classes |

#### Usage

```tsx
import { ContactCard } from "@/components/booking/contact-card"

// Full contact card
<ContactCard />

// Compact inline version
<ContactCard variant="compact" />

// Only email and phone
<ContactCard showWhatsApp={false} showLocation={false} />
```

---

### BookingSidebar Component

A reusable booking sidebar for tour and camping detail pages.

#### Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `itemName` | `string` | Yes | - | Name of the item |
| `itemId` | `string` | Yes | - | Unique identifier |
| `itemType` | `"tour" \| "camping"` | No | `"tour"` | Type for styling |
| `price` | `string` | No | `"Contact for Price"` | Price display |
| `priceLabel` | `string` | No | `"Custom pricing available"` | Price subtitle |
| `duration` | `string` | No | - | Duration info |
| `difficulty` | `string` | No | - | Difficulty level |
| `rating` | `number` | No | - | Rating value |
| `reviews` | `number` | No | - | Number of reviews |
| `showDatePicker` | `boolean` | No | `true` | Show date picker |
| `showGuestSelector` | `boolean` | No | `true` | Show guest selector |
| `className` | `string` | No | - | Additional CSS classes |

#### Usage

```tsx
import { BookingSidebar } from "@/components/booking/booking-sidebar"

// Tour sidebar
<BookingSidebar
  itemName="Classic Desert Tour"
  itemId="desert-001"
  itemType="tour"
  duration="3 days / 2 nights"
  rating={4.9}
  reviews={247}
/>

// Camping sidebar
<BookingSidebar
  itemName="Desert Oasis Camp"
  itemId="camp-001"
  itemType="camping"
  duration="2-3 days"
  difficulty="Easy"
/>
```

---

## Tour Components

### TourCard Component

A reusable tour card component extracted from the tours section.

#### Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `tour` | `Tour` | Yes | - | Tour data object |
| `variant` | `"default" \| "featured" \| "compact"` | No | `"default"` | Visual style |
| `showBookButton` | `boolean` | No | `true` | Show booking button |
| `className` | `string` | No | - | Additional CSS classes |
| `style` | `CSSProperties` | No | - | Inline styles |

#### Usage

```tsx
import { TourCard } from "@/components/tours/tour-card"
import { tours } from "@/lib/tours-data"

// Default card
<TourCard tour={tours[0]} />

// Compact card (for grids)
<TourCard tour={tours[0]} variant="compact" />

// Without book button
<TourCard tour={tours[0]} showBookButton={false} />
```

---

### TourList Component

A reusable tour grid/list component.

#### Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `tours` | `Tour[]` | Yes | - | Array of tour data |
| `columns` | `1 \| 2 \| 3 \| 4` | No | `2` | Grid columns |
| `showBookButton` | `boolean` | No | `true` | Show booking buttons |
| `className` | `string` | No | - | Additional CSS classes |

#### Usage

```tsx
import { TourList } from "@/components/tours/tour-list"
import { tours } from "@/lib/tours-data"

// Default 2-column grid
<TourList tours={tours} />

// 3-column grid
<TourList tours={tours} columns={3} />

// 4-column compact grid
<TourList tours={tours} columns={4} showBookButton={false} />
```

---

### TourDetail Component

A complete tour detail page layout with gallery, itinerary, and booking sidebar.

#### Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `tour` | `Tour` | Yes | - | Tour data object |
| `relatedTours` | `Tour[]` | No | `[]` | Related tours to display |
| `className` | `string` | No | - | Additional CSS classes |

#### Usage

```tsx
import { TourDetail } from "@/components/tours/tour-detail"
import { tours } from "@/lib/tours-data"

const tour = tours.find(t => t.id === "classic-desert-tour")
const related = tours.filter(t => t.id !== tour.id).slice(0, 3)

<TourDetail tour={tour} relatedTours={related} />
```

---

## Camping Components

### CampingCard Component

A reusable camping card component.

#### Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `experience` | `CampingExperience` | Yes | - | Camping data object |
| `variant` | `"default" \| "featured" \| "compact"` | No | `"default"` | Visual style |
| `showBookButton` | `boolean` | No | `true` | Show booking button |
| `className` | `string` | No | - | Additional CSS classes |
| `style` | `CSSProperties` | No | - | Inline styles |

#### Usage

```tsx
import { CampingCard } from "@/components/camping/camping-card"
import { campingExperiences } from "@/lib/camping-data"

<CampingCard experience={campingExperiences[0]} />
<CampingCard experience={campingExperiences[0]} variant="compact" />
```

---

### CampingList Component

A reusable camping grid/list component.

#### Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `experiences` | `CampingExperience[]` | Yes | - | Array of camping data |
| `columns` | `1 \| 2 \| 3 \| 4` | No | `3` | Grid columns |
| `showBookButton` | `boolean` | No | `true` | Show booking buttons |
| `className` | `string` | No | - | Additional CSS classes |

#### Usage

```tsx
import { CampingList } from "@/components/camping/camping-list"
import { campingExperiences } from "@/lib/camping-data"

<CampingList experiences={campingExperiences} columns={3} />
<CampingList experiences={campingExperiences} columns={2} />
```

---

### CampingDetail Component

A complete camping detail page layout.

#### Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `experience` | `CampingExperience` | Yes | - | Camping data object |
| `relatedExperiences` | `CampingExperience[]` | No | `[]` | Related experiences |
| `className` | `string` | No | - | Additional CSS classes |

#### Usage

```tsx
import { CampingDetail } from "@/components/camping/camping-detail"
import { campingExperiences } from "@/lib/camping-data"

const experience = campingExperiences.find(e => e.id === "desert-oasis-camp")
const related = campingExperiences.filter(e => e.id !== experience.id).slice(0, 3)

<CampingDetail experience={experience} relatedExperiences={related} />
```

---

## Common Components

### Header Component

A configurable navigation header.

#### Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `logoPath` | `string` | No | `"/logo.png"` | Logo image path |
| `logoAlt` | `string` | No | - | Logo alt text |
| `navigationLinks` | `NavigationLink[]` | No | Default links | Custom navigation |
| `showContactInfo` | `boolean` | No | `true` | Show contact info |
| `showLanguageSwitcher` | `boolean` | No | `true` | Show language switcher |
| `showBookButton` | `boolean` | No | `true` | Show book now button |
| `transparent` | `boolean` | No | `false` | Transparent background |
| `className` | `string` | No | - | Additional CSS classes |

#### Usage

```tsx
import { Header } from "@/components/common/header"

// Default header
<Header />

// Transparent header (for hero sections)
<Header transparent />

// Custom navigation
<Header
  navigationLinks={[
    { href: "/", labelKey: "home" },
    { href: "/tours", labelKey: "tours" },
    { href: "/custom", labelKey: "customPage" }
  ]}
/>
```

---

### Footer Component

A configurable footer with contact information and links.

#### Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `showBuilderCredit` | `boolean` | No | `true` | Show builder credit |
| `showSocialLinks` | `boolean` | No | `true` | Show social links |
| `showContactInfo` | `boolean` | No | `true` | Show contact info |
| `socialLinks` | `SocialLinks` | No | - | Custom social links |
| `className` | `string` | No | - | Additional CSS classes |

#### Usage

```tsx
import { Footer } from "@/components/common/footer"

// Default footer
<Footer />

// Without builder credit
<Footer showBuilderCredit={false} />

// Without contact info
<Footer showContactInfo={false} />
```

---

### LanguageSwitcher Component

A bilingual language toggle component.

#### Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `availableLanguages` | `AvailableLanguage[]` | No | `[{code: "en", label: "EN"}, {code: "es", label: "ES"}]` | Available languages |
| `onLanguageChange` | `(lang: string) => void` | No | - | Custom change handler |
| `className` | `string` | No | - | Additional CSS classes |

#### Usage

```tsx
import { LanguageSwitcher } from "@/components/common/language-switcher"

// Default EN/ES switcher
<LanguageSwitcher />

// Custom languages
<LanguageSwitcher
  availableLanguages={[
    { code: "en", label: "English" },
    { code: "es", label: "Español" },
    { code: "fr", label: "Français" }
  ]}
/>
```

---

## Booking Configuration

The booking system supports multiple methods. Configure your preferred method in `lib/booking-config.ts`:

```typescript
import { bookingConfig } from "@/lib/booking-config"

// Check current method
console.log(bookingConfig.method) // "whatsapp" | "email" | "webhook"

// Check if WhatsApp is enabled
console.log(bookingConfig.whatsapp.enabled) // true
```

### Methods

#### WhatsApp (Default)
```typescript
bookingConfig.method = "whatsapp"
bookingConfig.whatsapp = {
  enabled: true,
  number: siteConfig.contact.whatsapp,
  countryCode: siteConfig.contact.countryCode,
}
```

#### Email
```typescript
bookingConfig.method = "email"
bookingConfig.email = {
  enabled: true,
  endpoint: "/api/contact",
  recipient: siteConfig.contact.email,
  subjectPrefix: "Booking Inquiry",
}
```

#### Webhook
```typescript
bookingConfig.method = "webhook"
bookingConfig.webhook = {
  enabled: true,
  url: process.env.NEXT_PUBLIC_BOOKING_WEBHOOK_URL,
  method: "POST",
}
```

---

## Customization Guide

### Adding New Tours

1. Open `lib/tours-data.ts`
2. Copy an existing tour object
3. Update the `id`, `title`, `subtitle`, and other fields
4. Add images to `public/images/tours/`

### Adding New Camping Experiences

1. Open `lib/camping-data.ts`
2. Copy an existing experience object
3. Update the `id`, `title`, `location`, and other fields
4. Add images to `public/images/camping/`

### Changing Contact Information

1. Open `lib/config.ts`
2. Update the `siteConfig.contact` object
3. Or set environment variables:
   - `NEXT_PUBLIC_CONTACT_EMAIL`
   - `NEXT_PUBLIC_CONTACT_PHONE`
   - `NEXT_PUBLIC_WHATSAPP_NUMBER`

### Changing Booking Method

1. Open `lib/booking-config.ts`
2. Change `bookingConfig.method` to your preferred method
3. Configure the relevant section (whatsapp/email/webhook)

### Customizing Colors

1. Open `app/globals.css`
2. Modify CSS variables in `:root` and `.dark` selectors
3. Update Tailwind configuration in `tailwind.config.ts`

### Adding New Languages

1. Open `lib/translations.ts`
2. Add new language to the `languages` array
3. Add translation strings for the new language
4. Update `LanguageSwitcher` component if needed

---

## TypeScript Interfaces

### Tour Interface
```typescript
interface Tour {
  id: string
  slug: string
  title: { en: string; es: string }
  subtitle: { en: string; es: string }
  duration: string
  price: number
  currency: string
  rating: number
  reviews: number
  image: string
  gallery: string[]
  itinerary: ItineraryItem[]
  included: string[]
  excluded: string[]
  highlights: string[]
  difficulty: "Easy" | "Medium" | "Hard"
}
```

### CampingExperience Interface
```typescript
interface CampingExperience {
  id: string
  slug: string
  title: { en: string; es: string }
  location: string
  duration: string
  price: number
  currency: string
  image: string
  gallery?: string[]
  activities: { en: string[]; es: string[] }
  whySpecial: { en: string; es: string }
  bestFor: { en: string; es: string }
  difficulty: "Easy" | "Moderate" | "Challenging"
  season: "All Year" | "Spring-Fall" | "Summer" | "Winter"
  departureCities: string[]
}
```

---

## File Structure

```
components/
├── booking/
│   ├── book-button.tsx
│   ├── contact-card.tsx
│   └── booking-sidebar.tsx
├── tours/
│   ├── tour-card.tsx
│   ├── tour-list.tsx
│   └── tour-detail.tsx
├── camping/
│   ├── camping-card.tsx
│   ├── camping-list.tsx
│   └── camping-detail.tsx
└── common/
    ├── header.tsx
    ├── footer.tsx
    └── language-switcher.tsx

lib/
├── config.ts
├── booking-config.ts
├── tours-data.ts
├── camping-data.ts
└── translations.ts
```

---

## Support

For issues or questions, please refer to the main README or open an issue on the repository.
