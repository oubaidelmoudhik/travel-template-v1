# Configuration Guide

This guide covers all configuration options for the Travel Template. For a quick start, see the [README.md](../README.md#configuration).

---

## Table of Contents

1. [lib/config.ts Reference](#libconfigts-reference)
2. [Environment Variables](#environment-variables)
3. [Booking Configuration](#booking-configuration)
4. [Language Configuration](#language-configuration)
5. [Common Customization Scenarios](#common-customization-scenarios)

---

## lib/config.ts Reference

The `lib/config.ts` file is the central source of truth for all brand, contact, and site metadata.

### Site Information

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `name` | `string` | Yes | `"Travel Template"` | Your company name |
| `tagline` | `string` | Yes | `"Luxury Travel Experiences"` | Short tagline |
| `url` | `string` | Yes | `"https://localhost:3000"` | Full website URL |
| `description` | `string` | Yes | - | Meta description for SEO |
| `author` | `string` | No | `"Template Author"` | Site author/publisher |

### Contact Information

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `contact.email` | `string` | Yes | `"contact@example.com"` | Primary email |
| `contact.phone` | `string` | Yes | `"1234567890"` | Phone (digits only) |
| `contact.whatsapp` | `string` | Yes | `"1234567890"` | WhatsApp number (no +) |
| `contact.countryCode` | `string` | Yes | `"1"` | Country code (no +) |

### Social Links

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `social.instagram` | `string` | No | `"#"` | Instagram URL |
| `social.facebook` | `string` | No | `"#"` | Facebook URL |
| `social.tripadvisor` | `string` | No | `"#"` | TripAdvisor URL |

### Builder Credit

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `builder.name` | `string` | No | `"DEV Agency"` | Builder name |
| `builder.url` | `string` | No | `"https://devagency.ma"` | Builder website |
| `builder.credit` | `string` | No | - | Credit text for footer |

### Helper Functions

The config exports several utility functions:

```typescript
// Generate WhatsApp URL
getWhatsAppUrl(message?: string): string
// Returns: https://wa.me/11234567890?text=Hello

// Generate phone link
getPhoneLink(): string
// Returns: tel:1234567890

// Format phone for display
getFormattedPhone(): string
// Returns: 123 456 7890

// Format WhatsApp for display
getFormattedWhatsApp(): string
// Returns: +1 123 456 7890
```

---

## Environment Variables

Environment variables are defined in `.env.example`. Copy to `.env.local` and fill in your values.

### Site Information Variables

```bash
# Your travel company/website name
NEXT_PUBLIC_SITE_NAME="Your Travel Company"

# Short tagline displayed in header/branding
NEXT_PUBLIC_SITE_TAGLINE="Luxury Desert Experiences"

# Full URL of your website (including https://)
NEXT_PUBLIC_SITE_URL="https://yourdomain.com"

# Meta description for SEO
NEXT_PUBLIC_SITE_DESCRIPTION="Your description..."

# Author/publisher name for SEO
NEXT_PUBLIC_SITE_AUTHOR="Your Company Name"
```

### Contact Variables

```bash
# Primary contact email address
NEXT_PUBLIC_CONTACT_EMAIL="contact@yourdomain.com"

# Primary contact phone number (no spaces or dashes)
NEXT_PUBLIC_CONTACT_PHONE="1234567890"

# WhatsApp number (no spaces or dashes, just digits)
# For Morocco (212): use 668676975
# For USA (1): use 1234567890
NEXT_PUBLIC_WHATSAPP_NUMBER="1234567890"

# Country code for WhatsApp (without + sign)
# Morocco: 212, USA: 1, Spain: 34, France: 33, UK: 44
NEXT_PUBLIC_WHATSAPP_COUNTRY_CODE="1"
```

### Social Media Variables

```bash
# Instagram profile URL (include https://)
NEXT_PUBLIC_SOCIAL_INSTAGRAM="https://www.instagram.com/yourprofile"

# Facebook page/profile URL (include https://)
NEXT_PUBLIC_SOCIAL_FACEBOOK="https://www.facebook.com/yourpage"

# TripAdvisor profile URL (include https://)
NEXT_PUBLIC_SOCIAL_TRIPADVISOR="https://www.tripadvisor.com/yourprofile"
```

### Security Notes

- Never commit `.env.local` to version control
- Use environment variables for values that change between deployments
- Variables prefixed with `NEXT_PUBLIC_` are exposed to the browser

---

## Booking Configuration

The template supports multiple booking methods. Configure in `lib/booking-config.ts`.

### WhatsApp (Default)

WhatsApp opens a chat with a pre-filled message containing tour details.

```typescript
import { bookingConfig } from "@/lib/booking-config"

bookingConfig.method = "whatsapp"
bookingConfig.whatsapp = {
  enabled: true,
  number: "1234567890",  // From config.contact.whatsapp
  countryCode: "1",       // From config.contact.countryCode
}
```

**WhatsApp URL format:**
```
https://wa.me/{countryCode}{number}?text={encoded_message}
```

### Email

Form data is sent to your email address.

```typescript
bookingConfig.method = "email"
bookingConfig.email = {
  enabled: true,
  recipient: "bookings@yourdomain.com",
  subjectPrefix: "New Booking Inquiry",
}
```

**Setup:** You'll need to create an API route in `app/api/contact/route.ts` to handle form submissions.

### Webhook

Send booking data to external services like Zapier, Make, or your own API.

```typescript
bookingConfig.method = "webhook"
bookingConfig.webhook = {
  enabled: true,
  url: "https://hooks.zapier.com/hooks/catch/xxx/yyy/",
  method: "POST",
  headers: {
    "Authorization": "Bearer your-api-key"
  }
}
```

---

## Language Configuration

### Current Languages

The template ships with English (en) and Spanish (es).

### Adding a New Language

1. **Add to `lib/translations.ts`:**

```typescript
export const translations = {
  en: { /* existing */ },
  es: { /* existing */ },
  fr: { /* new French translations */ }
}
```

2. **Add to `contexts/language-context.tsx`:**

```typescript
const languages = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "fr", label: "Français", flag: "🇫🇷" },  // Add this
]
```

3. **Update `components/common/language-switcher.tsx`** if needed.

### Translating Content

Each key in `translations.ts` must have entries for all languages:

```typescript
// ✅ Correct
home: { en: "Home", es: "Inicio", fr: "Accueil" }

// ❌ Incorrect (missing French)
home: { en: "Home", es: "Inicio" }
```

---

## Common Customization Scenarios

### How to Change the Logo

1. Replace `public/logo.png` with your logo
2. Update `public/apple-touch-icon.png` (180x180)
3. Generate favicons at [realfavicongenerator.net](https://realfavicongenerator.net/)
4. Replace files in `public/`

### How to Change Contact Information

**Option 1: Environment Variables (Recommended)**
```bash
# Edit .env.local
NEXT_PUBLIC_CONTACT_EMAIL="new@email.com"
NEXT_PUBLIC_CONTACT_PHONE="9876543210"
```

**Option 2: Direct Edit**
```typescript
// Edit lib/config.ts
contact: {
  email: "new@email.com",
  phone: "9876543210",
  whatsapp: "9876543210",
  countryCode: "1",
}
```

### How to Add Social Media Links

```bash
# Edit .env.local
NEXT_PUBLIC_SOCIAL_INSTAGRAM="https://instagram.com/newprofile"
NEXT_PUBLIC_SOCIAL_FACEBOOK="https://facebook.com/newpage"
NEXT_PUBLIC_SOCIAL_TRIPADVISOR="https://tripadvisor.com/newprofile"
```

### How to Remove Builder Credit

**Option 1: Hide via prop**
```tsx
<Footer showBuilderCredit={false} />
```

**Option 2: Edit config**
```typescript
// Edit lib/config.ts
builder: {
  name: "",
  url: "",
  credit: "",
}
```

### How to Change WhatsApp Number

**Important:** Do not include + sign or spaces.

```bash
# Morocco example
NEXT_PUBLIC_WHATSAPP_COUNTRY_CODE="212"
NEXT_PUBLIC_WHATSAPP_NUMBER="668676975"

# USA example
NEXT_PUBLIC_WHATSAPP_COUNTRY_CODE="1"
NEXT_PUBLIC_WHATSAPP_NUMBER="1234567890"
```

### How to Add a New Tour

1. Open `lib/tours-data.ts`
2. Add a new object to the `tours` array:

```typescript
{
  id: "new-tour-id",
  slug: "new-tour-id",
  title: {
    en: "New Tour Name",
    es: "Nombre del Nuevo Tour"
  },
  subtitle: {
    en: "Short description",
    es: "Descripción corta"
  },
  duration: "3 days / 2 nights",
  price: 299,
  currency: "USD",
  rating: 4.8,
  reviews: 50,
  image: "/images/tours/new-tour-id-main.webp",
  gallery: [
    "/images/tours/new-tour-id-1.webp",
    "/images/tours/new-tour-id-2.webp",
  ],
  itinerary: [
    {
      day: 1,
      title: "Day 1 Title",
      description: "Day 1 description",
      highlights: ["Highlight 1", "Highlight 2"]
    }
  ],
  included: ["Item 1", "Item 2"],
  excluded: ["Item 1"],
  highlights: ["Benefit 1", "Benefit 2"],
  difficulty: "Easy"
}
```

3. Add images to `public/images/tours/`

### How to Modify the Hero Section

Edit `components/premium-hero-section.tsx`:
- Change background images in `heroSliderImages` array
- Update hero text
- Modify search form fields

### How to Change Color Scheme

See [THEME_CUSTOMIZATION.md](THEME_CUSTOMIZATION.md) for detailed instructions and pre-built color schemes.

---

## Next Steps

- Read [COMPONENT_GUIDE.md](COMPONENT_GUIDE.md) for component documentation
- See [THEME_CUSTOMIZATION.md](THEME_CUSTOMIZATION.md) for styling options
- Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md) if you encounter issues
