# Theme Customization Guide

This guide explains how to customize the visual appearance of the Travel Template. All color, font, and gradient configurations can be changed by editing a single CSS file.

---

## Quick Start

The theme is configured in **`app/globals.css`** under the `:root` selector. Look for the `--color-*` variables to change colors, `--font-*` variables for fonts, and `--gradient-*` variables for gradients.

---

## Changing Colors

### Primary Colors (Brand)

The primary color scheme is used for buttons, links, and main accents.

```css
:root {
  /* Main brand color */
  --color-primary: #d97706;
  
  /* Darker shade for hover states */
  --color-primary-dark: #b45309;
  
  /* Light shade for backgrounds and accents */
  --color-primary-light: #fcd34d;
}
```

### Secondary and Accent Colors

```css
:root {
  /* Secondary actions (green for camping/success) */
  --color-secondary: #059669;
  
  /* Links and forms (blue) */
  --color-accent: #2563eb;
}
```

### UI Colors

```css
:root {
  --color-background: #ffffff;
  --color-foreground: #09090b;
  --color-muted: #f4f4f5;
  --color-muted-foreground: #71717a;
  --color-border: #e4e4e7;
  --color-card: #ffffff;
  --color-card-foreground: #09090b;
}
```

---

## Changing Fonts

### In `app/globals.css`

```css
:root {
  --font-primary: var(--font-inter);
  --font-display: var(--font-playfair);
}
```

### In `app/layout.tsx`

To change fonts, modify the Google Fonts import:

```typescript
// 1. Import your desired font
import { Inter, Playfair_Display } from "next/font/google";

// 2. Configure with your font
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",  // This must match --font-primary in globals.css
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",  // This must match --font-display in globals.css
});

// 3. Add variables to html element
<html className={`${inter.variable} ${playfair.variable}`}>
```

---

## Changing Gradients

### Primary Gradient

Used for buttons, badges, and prominent UI elements.

```css
:root {
  --gradient-primary: linear-gradient(135deg, #d97706 0%, #ea580c 100%);
}
```

### Secondary Gradient

Used for camping section and secondary accents.

```css
:root {
  --gradient-secondary: linear-gradient(135deg, #059669 0%, #0d9488 100%);
}
```

---

## Pre-built Color Schemes

You can use one of these pre-built color schemes by copying the values into `app/globals.css`:

### Ocean Blue (Professional)

```css
:root {
  --color-primary: #2563eb;
  --color-primary-dark: #1d4ed8;
  --color-primary-light: #93c5fd;
  --color-secondary: #0891b2;
  --color-accent: #6366f1;
  --gradient-primary: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
}
```

### Forest Green (Natural)

```css
:root {
  --color-primary: #16a34a;
  --color-primary-dark: #15803d;
  --color-primary-light: #86efac;
  --color-secondary: #ca8a04;
  --color-accent: #0d9488;
  --gradient-primary: linear-gradient(135deg, #16a34a 0%, #15803d 100%);
}
```

### Sunset Orange (Warm)

```css
:root {
  --color-primary: #ea580c;
  --color-primary-dark: #c2410c;
  --color-primary-light: #fdba74;
  --color-secondary: #dc2626;
  --color-accent: #f59e0b;
  --gradient-primary: linear-gradient(135deg, #ea580c 0%, #c2410c 100%);
}
```

### Royal Purple (Luxury)

```css
:root {
  --color-primary: #7c3aed;
  --color-primary-dark: #6d28d9;
  --color-primary-light: #c4b5fd;
  --color-secondary: #db2777;
  --color-accent: #8b5cf6;
  --gradient-primary: linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%);
}
```

### Rose Pink (Modern)

```css
:root {
  --color-primary: #e11d48;
  --color-primary-dark: #be123c;
  --color-primary-light: #fda4af;
  --color-secondary: #f472b6;
  --color-accent: #ec4899;
  --gradient-primary: linear-gradient(135deg, #e11d48 0%, #be123c 100%);
}
```

---

## Dark Mode

Dark mode colors are configured in the `[data-theme="dark"]` selector:

```css
[data-theme="dark"],
.dark {
  --color-primary: #f59e0b;
  --color-primary-dark: #d97706;
  --color-primary-light: #fde68a;
  --color-secondary: #10b981;
  --color-accent: #3b82f6;
  
  --color-background: #09090b;
  --color-foreground: #fafafa;
  --color-muted: #27272a;
  --color-muted-foreground: #a1a1aa;
  --color-border: #27272a;
  --color-card: #09090b;
  --color-card-foreground: #fafafa;
}
```

---

## Tailwind CSS Classes

After changing CSS variables, you can use these Tailwind classes:

| Class | Description |
|-------|-------------|
| `bg-primary` | Primary background color |
| `text-primary` | Primary text color |
| `text-primary-dark` | Primary dark text color |
| `text-primary-light` | Primary light text color |
| `bg-primary-light` | Primary light background |
| `from-primary` | Gradient start (primary) |
| `to-primary-dark` | Gradient end (primary dark) |
| `border-primary` | Primary border color |
| `hover:bg-primary` | Primary hover state |
| `focus:border-primary` | Primary focus state |
| `bg-secondary` | Secondary background |
| `text-secondary` | Secondary text color |
| `bg-accent` | Accent background |
| `text-accent` | Accent text color |
| `gradient-primary` | Primary gradient background |
| `gradient-secondary` | Secondary gradient background |
| `gradient-text` | Gradient text effect |

---

## Example: Creating a Custom Theme

Here's a complete example of a custom purple theme:

### Step 1: Update `app/globals.css`

```css
:root {
  /* Purple Primary */
  --color-primary: #8b5cf6;
  --color-primary-dark: #7c3aed;
  --color-primary-light: #c4b5fd;
  
  /* Pink Secondary */
  --color-secondary: #ec4899;
  --color-accent: #6366f1;
  
  /* Purple Gradient */
  --gradient-primary: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  --gradient-secondary: linear-gradient(135deg, #ec4899 0%, #f472b6 100%);
  
  /* ... keep other variables ... */
}

[data-theme="dark"],
.dark {
  /* Adjust for dark mode */
  --color-primary: #a78bfa;
  --color-primary-dark: #8b5cf6;
  --color-primary-light: #ddd6fe;
}
```

### Step 2: Update `app/layout.tsx` (if needed)

If you want different fonts:

```typescript
import { Poppins, Playfair_Display } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});
```

---

## Tips for Color Selection

1. **Primary Color**: Choose a color that represents your brand. This will be used most frequently.

2. **Primary Dark**: Should be darker than primary for hover/active states. A good rule is 10-20% darker.

3. **Primary Light**: Should be lighter for subtle backgrounds. A good rule is 30-40% lighter.

4. **Secondary**: Often a complementary or analogous color. Used for camping/success indicators.

5. **Accent**: Used for links and forms. Should provide good contrast with primary.

6. **Gradients**: Typically range from primary to primary-dark or mix primary with secondary.

---

## Troubleshooting

### Colors not updating?
- Clear browser cache
- Check if you're editing the correct CSS file
- Ensure the variable name is spelled correctly

### Tailwind classes not working?
- Run `npm run build` to regenerate Tailwind classes
- Check that `tailwind.config.ts` includes your new color variables

### Dark mode not working?
- Ensure dark mode toggle adds/removes `dark` class to `<html>`
- Check that CSS variables are defined in `[data-theme="dark"]` selector

---

## File Reference

| File | Purpose |
|------|---------|
| `app/globals.css` | Main theme configuration |
| `tailwind.config.ts` | Tailwind color mappings |
| `lib/theme.ts` | TypeScript theme config (reference) |
| `app/layout.tsx` | Font configuration |
