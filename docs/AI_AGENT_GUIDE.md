# AI Agent Guide

This guide helps AI agents understand the Travel Template structure and make changes safely.

---

## Overview

The Travel Template is built with:
- **Next.js 15** - App Router, Server Components
- **TypeScript** - Strict mode enabled
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Component library

---

## Quick Reference

### Where to Find Configuration

| What to Change | File | Notes |
|----------------|------|-------|
| Site name, tagline | `lib/config.ts` | Central config |
| Contact info | `lib/config.ts` | Or `.env.local` |
| Social links | `lib/config.ts` | Or `.env.local` |
| WhatsApp settings | `lib/config.ts` | Number, country code |
| Booking method | `lib/booking-config.ts` | WhatsApp/Email/Webhook |

### Where to Find Content

| What to Change | File | Notes |
|----------------|------|-------|
| Tour data | `lib/tours-data.ts` | Follow Tour interface |
| Camping data | `lib/camping-data.ts` | Follow CampingExperience interface |
| Page text | `lib/translations.ts` | Bilingual (en/es) |
| Hero content | `components/premium-hero-section.tsx` | Header text, images |

### Where to Find Styles

| What to Change | File | Notes |
|----------------|------|-------|
| Colors | `app/globals.css` | CSS variables in :root |
| Fonts | `app/layout.tsx` | Google Fonts imports |
| Gradients | `app/globals.css` | --gradient-* variables |
| Dark mode | `app/globals.css` | .dark selector |

---

## Critical Rules for AI Agents

### DO

✅ Follow existing patterns and conventions
✅ Use TypeScript interfaces from data files
✅ Keep translations synchronized between languages
✅ Test changes before suggesting
✅ Update all relevant files (data, translations, etc.)
✅ Add type safety

### DON'T

❌ Remove required TypeScript fields
❌ Break existing functionality
❌ Use `any` type without reason
❌ Skip type checking
❌ Hardcode values that should be in config
❌ Remove shadcn/ui component attributions

---

## Common Tasks

### Task: Add a New Tour

**Files to modify:**
1. `lib/tours-data.ts` - Add tour object
2. `lib/translations.ts` - Add any new text (if needed)
3. `public/images/tours/` - Add images

**Steps:**
```typescript
// 1. Add to lib/tours-data.ts
{
  id: "new-tour-slug",
  slug: "new-tour-slug",
  title: { en: "Tour Name", es: "Nombre del Tour" },
  // ... complete all required fields
}

// 2. Add images to public/images/tours/
// tour-new-tour-slug-main.webp
// tour-new-tour-slug-1.webp
```

### Task: Change Colors

**Files to modify:**
1. `app/globals.css` - Update CSS variables

**Steps:**
```css
/* In app/globals.css */
:root {
  --color-primary: #new-color;    /* Your primary */
  --color-primary-dark: #new-dark; /* Hover state */
  --color-secondary: #new-sec;     /* Secondary color */
}
```

### Task: Add a New Language

**Files to modify:**
1. `lib/translations.ts` - Add language object
2. `contexts/language-context.tsx` - Add to languages array
3. `components/common/language-switcher.tsx` - Update if needed

**Steps:**
```typescript
// 1. In lib/translations.ts
export const translations = {
  en: { /* existing */ },
  es: { /* existing */ },
  fr: { /* new French translations */ }
}

// 2. In contexts/language-context.tsx
const languages = [
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
  { code: "fr", label: "Français" }, // Add this
]
```

### Task: Change Booking Method

**Files to modify:**
1. `lib/booking-config.ts` - Change method
2. Create API route if needed (for email/webhook)

**Steps (WhatsApp to Email):**
```typescript
// In lib/booking-config.ts
bookingConfig.method = "email"
bookingConfig.email = {
  enabled: true,
  recipient: "bookings@example.com",
  subjectPrefix: "New Booking",
}
```

### Task: Update Contact Information

**Files to modify:**
1. `.env.local` - Update environment variables
   OR
2. `lib/config.ts` - Update hardcoded values

**Recommended: Use .env.local**
```bash
NEXT_PUBLIC_CONTACT_EMAIL="new@email.com"
NEXT_PUBLIC_CONTACT_PHONE="9876543210"
NEXT_PUBLIC_WHATSAPP_NUMBER="9876543210"
```

---

## Type Safety Requirements

### Required Interfaces

Always use these interfaces from the data files:

```typescript
// lib/tours-data.ts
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

// lib/camping-data.ts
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

### Import Patterns

```typescript
// Correct imports
import { tours, type Tour } from "@/lib/tours-data"
import { campingExperiences, type CampingExperience } from "@/lib/camping-data"
```

---

## Files That Should NOT Be Modified

| Directory/File | Reason |
|---------------|--------|
| `components/ui/` | shadcn/ui components - use add/update commands |
| `node_modules/` | Dependencies |
| `package.json` | Unless adding dependencies |
| `tailwind.config.ts` | Only if extending Tailwind |
| `tsconfig.json` | TypeScript configuration |

### If You Need to Modify shadcn/ui Components

Use the shadcn/ui CLI:

```bash
# Add a component
npx shadcn@latest add button

# Update a component
npx shadcn@latest add button --overwrite
```

---

## Code Style Guidelines

### Import Order

```typescript
// 1. React
import * as React from "react"

// 2. Next.js
import Link from "next/link"
import Image from "next/image"

// 3. Third-party
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

// 4. @/ components
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

// 5. @/ lib
import { cn } from "@/lib/utils"
import { siteConfig } from "@/lib/config"

// 6. Relative
import { Footer } from "./footer"
```

### Component Patterns

```typescript
// Use forwardRef for components that need refs
const MyComponent = React.forwardRef<HTMLDivElement, MyComponentProps>(
  ({ className, ...props }, ref) => {
    return <div ref={ref} className={cn(className)} {...props} />
  }
)
MyComponent.displayName = "MyComponent"

// Use TypeScript for props
interface MyComponentProps {
  title: string
  variant?: "default" | "large"
}
```

### TypeScript Rules

- No implicit `any`
- Explicit return types for exported functions
- Use `null` instead of `undefined` for optional values
- Prefer `interface` for object types
- Use `type` for unions/primitives

---

## Validation Commands

After making changes, run these commands:

```bash
# TypeScript type check
npx tsc --noEmit

# ESLint
npm run lint

# Build check
npm run build
```

---

## Common Error Messages

| Error | Solution |
|-------|----------|
| `Module not found` | Check import path, run `npm install` |
| `Type 'X' is not assignable` | Check interface requirements |
| `Property 'X' does not exist` | Object missing required field |
| `Expected 1 arguments` | Missing required prop |
| `Cannot find module '@/...'` | Check path alias in tsconfig.json |

---

## Getting Help

If stuck on a task:

1. Check the relevant documentation file
2. Search for similar patterns in existing code
3. Verify TypeScript interfaces
4. Test incrementally
5. Ask for clarification

---

## Summary

**Remember:**
- Configuration → `lib/config.ts` or `.env.local`
- Content → Data files (`lib/tours-data.ts`, etc.)
- Styles → `app/globals.css`
- Translations → `lib/translations.ts`
- Type safety is required
- Follow existing patterns
