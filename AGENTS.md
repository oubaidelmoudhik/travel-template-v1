# AGENTS.md

This file provides coding guidelines for AI agents working in this repository.

## Build, Lint, and Test Commands

```bash
# Development server
npm run dev          # Start Next.js dev server on port 3000

# Production build
npm run build        # Run Next.js build (strict type checking)
npm run start        # Start production server after build

# Linting
npm run lint         # Run ESLint on entire project
npx eslint . --ext .ts,.tsx --fix  # Auto-fix linting issues

# Type checking
npx tsc --noEmit     # Run TypeScript compiler without emitting files
```

**Note:** This project does not currently have a test framework configured.

## Project Overview

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript with strict mode enabled
- **Styling:** Tailwind CSS with shadcn/ui components
- **UI Components:** "new-york" style from shadcn/ui
- **Icons:** Lucide React
- **Forms:** react-hook-form with zod validation
- **Fonts:** Inter (sans), Playfair Display (display/headings)
- **Dark Mode:** Enabled via `class` strategy on `html` element

## Code Style Guidelines

### TypeScript
- Strict mode enabled - no implicit `any` allowed
- Use explicit return types for exported functions
- Define interfaces for complex objects; use `type` for unions/primitives
- Use `null` instead of `undefined` for optional values
- Prefer `satisfies` keyword for type assertions when appropriate

### Imports
Group imports by category (blank line between groups):
```typescript
// 1. React imports
import * as React from 'react'

// 2. Next.js imports
import Link from 'next/link'
import type { Metadata } from 'next'

// 3. Third-party libraries
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

// 4. @/ components
import { Button } from '@/components/ui/button'

// 5. @/ lib utilities
import { cn } from '@/lib/utils'

// 6. Relative imports
import { Footer } from './footer'
```

### File & Directory Naming
- Directories: lowercase (`components/`, `lib/`, `hooks/`, `contexts/`)
- Component files: PascalCase (`HeroSection.tsx`, `TourCard.tsx`)
- Utility files: camelCase (`utils.ts`, `formatters.ts`)
- Hook files: camelCase with `use` prefix (`use-mobile.ts`, `useMediaQuery.ts`)

### React Components
- Use React Server Components by default; add `"use client"` only when needed
- Use `forwardRef` for components that need ref forwarding (e.g., Card, Button)
- Always set `displayName` for forwarded components
- Keep components small and focused; extract reusable logic

### Component Patterns

**ForwardRef Component Pattern:**
```typescript
import * as React from 'react'
import { cn } from '@/lib/utils'

const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('rounded-lg border bg-card shadow-sm', className)}
      {...props}
    />
  )
)
Card.displayName = 'Card'

export { Card }
```

**Compound Components Pattern:**
```typescript
const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex flex-col p-6', className)} {...props} />
  )
)
CardHeader.displayName = 'CardHeader'

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter }
```

**CVA Variants Pattern:**
```typescript
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva('...', {
  variants: {
    variant: {
      default: '...',
      secondary: '...',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}
```

### Tailwind CSS
- Use `cn()` from `@/lib/utils` for conditional classes:
  ```tsx
  className={cn(
    "base-styles",
    variant === "primary" && "primary-styles",
    className
  )}
  ```
- Use semantic color names with CSS variables:
  ```css
  bg-primary text-primary-foreground
  bg-muted text-muted-foreground
  bg-card text-card-foreground
  ```
- Use `--font-inter` and `--font-playfair` CSS variables for fonts
- Create reusable classes in `globals.css` under `@layer components`

### Form Validation (react-hook-form + zod)
```typescript
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
})

type FormSchema = z.infer<typeof formSchema>

const form = useForm<FormSchema>({
  resolver: zodResolver(formSchema),
  defaultValues: { name: '', email: '' },
})
```

### Naming Conventions
| Type | Convention | Example |
|------|------------|---------|
| Components | PascalCase | `HeroSection`, `TourCard` |
| Props interfaces | PascalCase + Props | `ButtonProps`, `CardProps` |
| Variables/functions | camelCase | `handleSubmit`, `isLoading` |
| Constants | camelCase or UPPER_SNAKE | `maxRetries` or `MAX_RETRIES` |
| Event handlers | on + PascalCase | `onClick`, `onSubmit`, `onToggle` |
| Boolean vars | is/has/should prefix | `isLoading`, `hasError` |

### Error Handling
- Use try/catch with specific error types
- Display user-friendly error messages via sonner toasts
- Wrap async operations in error boundaries
- Never leave `console.log` statements in production code

### File Paths
Use `@/` alias for all imports (configured in tsconfig.json):
- Components: `@/components/`
- UI components: `@/components/ui/`
- Utilities: `@/lib/utils/`
- Hooks: `@/hooks/`
- Contexts: `@/contexts/`

### Image & Font Optimization
- Use `next/image` for all images (automatic optimization)
- Use `next/font` for Google Fonts (self-hosted, zero layout shift):
  ```tsx
  import { Inter } from 'next/font/google'
  const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
  ```

### Dark Mode
- Toggle via `class` on `<html>` element
- Access theme with `next-themes` ThemeProvider
- CSS variables in `:root` (light) and `.dark` selector

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with fonts, providers
│   ├── page.tsx           # Home page
│   ├── globals.css        # Global styles with CSS variables
│   └── [routes]/          # Route-specific pages
├── components/
│   ├── ui/               # shadcn/ui components
│   └── [feature]/        # Feature-specific components
├── contexts/              # React contexts (language, theme, etc.)
├── hooks/                 # Custom React hooks
└── lib/                   # Utilities and shared code
    └── utils.ts          # cn() helper
```
