# Travel Template - Premium Next.js Booking Website

A fully-featured, bilingual travel booking template built with Next.js 16, TypeScript, and Tailwind CSS. Perfect for travel agencies, tour operators, and adventure companies looking to launch a professional online presence quickly.

[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-cyan)](https://tailwindcss.com/)
[![shadcn/ui](https://img.shields.io/badge/shadcn/ui-new--york-black)](https://ui.shadcn.com/)

---

## Features

- **Next.js 16 App Router** - Modern React framework with server components
- **TypeScript** - Full type safety for maintainable code
- **Tailwind CSS + shadcn/ui** - Beautiful, accessible components
- **Bilingual Support** - English/Spanish (easily extendable)
- **WhatsApp Booking** - Integrated WhatsApp contact with pre-filled messages
- **Dark Mode** - Automatic dark mode support
- **Mobile Responsive** - Optimized for all devices
- **SEO Optimized** - Comprehensive metadata and Open Graph tags
- **Image Gallery** - Lightbox gallery with zoom support
- **Booking Sidebar** - Complete booking flow with date picker
- **Internationalization Ready** - Easy to add more languages

---

## Quick Start

### Prerequisites

- Node.js 18.17 or later
- npm or pnpm package manager

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd travel-template

# Install dependencies
npm install
# or
pnpm install

# Copy environment variables
cp .env.example .env.local

# Run development server
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Configuration

### 1. Environment Variables

Edit `.env.local` with your information:

```bash
# Site Information
NEXT_PUBLIC_SITE_NAME="Your Travel Company"
NEXT_PUBLIC_SITE_TAGLINE="Your Tagline Here"
NEXT_PUBLIC_SITE_URL="https://yourdomain.com"

# Contact Information
NEXT_PUBLIC_CONTACT_EMAIL="contact@yourdomain.com"
NEXT_PUBLIC_CONTACT_PHONE="1234567890"
NEXT_PUBLIC_WHATSAPP_NUMBER="1234567890"
NEXT_PUBLIC_WHATSAPP_COUNTRY_CODE="1"

# Social Media
NEXT_PUBLIC_SOCIAL_INSTAGRAM="https://instagram.com/yourprofile"
NEXT_PUBLIC_SOCIAL_FACEBOOK="https://facebook.com/yourpage"
NEXT_PUBLIC_SOCIAL_TRIPADVISOR="https://tripadvisor.com/yourprofile"
```

### 2. Site Configuration

For additional customization, edit `lib/config.ts`:

```typescript
export const siteConfig = {
  name: "Your Travel Company",
  tagline: "Your Tagline",
  url: "https://yourdomain.com",
  // ... more options
}
```

### 3. Interactive Setup

Run the setup script for guided configuration:

```bash
npm run setup
```

---

## Adding Content

### Adding New Tours

1. Open `lib/tours-data.ts`
2. Copy an existing tour object
3. Update the following fields:
   - `id` - Unique identifier (kebab-case)
   - `slug` - URL-friendly version
   - `title` - Bilingual title
   - `subtitle` - Bilingual subtitle
   - `image` - Main image path
   - `gallery` - Array of gallery images

**Image naming convention:**
```
/images/tours/tour-[id]-main.webp    # Main image (800x600)
/images/tours/tour-[id]-1.webp        # Gallery image 1
/images/tours/tour-[id]-2.webp        # Gallery image 2
```

### Adding Camping Experiences

1. Open `lib/camping-data.ts`
2. Copy an existing experience object
3. Update the required fields

**Image naming convention:**
```
/images/camping/camping-[id]-main.webp  # Main image
/images/camping/camping-[id]-1.webp    # Gallery image 1
```

### Translating Content

All user-facing text is in `lib/translations.ts`. Each key has English (`en`) and Spanish (`es`) versions:

```typescript
export const translations = {
  en: { /* English strings */ },
  es: { /* Spanish strings */ }
}
```

To add a new language, see [docs/CONFIGURATION.md](docs/CONFIGURATION.md#language-configuration).

---

## Customization

### Changing Colors

Edit `app/globals.css` to customize the color scheme:

```css
:root {
  --color-primary: #d97706;
  --color-primary-dark: #b45309;
  --color-secondary: #059669;
  --color-accent: #2563eb;
}
```

See [docs/THEME_CUSTOMIZATION.md](docs/THEME_CUSTOMIZATION.md) for pre-built color schemes.

### Changing Fonts

1. Open `app/layout.tsx`
2. Replace the Google Font imports
3. Update CSS variables in `app/globals.css`

### Booking Methods

Configure how bookings are handled in `lib/booking-config.ts`:

- **WhatsApp** (default) - Opens WhatsApp with pre-filled message
- **Email** - Sends form data to your email
- **Webhook** - Sends data to Zapier, Make, or custom endpoint

---

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy

```bash
# Or use Vercel CLI
npm i -g vercel
vercel
```

### Netlify

1. Push your code to GitHub
2. Import project to [Netlify](https://netlify.com)
3. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
4. Add environment variables

### Static Export

For static hosting (no server):

1. Edit `next.config.mjs`:
```javascript
const nextConfig = {
  output: 'export',
  images: { unoptimized: true }
}
```

2. Run `npm run build`
3. Upload the `out/` folder

---

## File Structure

```
travel-template/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with fonts, metadata
│   ├── page.tsx           # Homepage
│   ├── globals.css        # Global styles + CSS variables
│   ├── tours/             # Tours pages
│   ├── camping/           # Camping pages
│   ├── about/             # About page
│   └── contact/           # Contact page
│
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── booking/          # Booking components
│   ├── tours/            # Tour components
│   ├── camping/          # Camping components
│   └── common/           # Shared components
│
├── contexts/             # React contexts (language, theme)
├── hooks/                # Custom React hooks
├── lib/                   # Utilities and data
│   ├── config.ts         # Site configuration
│   ├── tours-data.ts     # Tour listings
│   ├── camping-data.ts   # Camping listings
│   ├── translations.ts   # i18n strings
│   └── utils.ts          # Helper functions
│
├── docs/                  # Documentation
├── scripts/               # Setup scripts
├── public/                # Static assets
│   └── images/           # Website images
│
├── package.json
├── tailwind.config.ts
└── next.config.mjs
```

For detailed documentation, see the [docs/](docs/) directory.

---

## Documentation

| Document | Description |
|----------|-------------|
| [Configuration Guide](docs/CONFIGURATION.md) | Complete configuration reference |
| [Component Guide](docs/COMPONENT_GUIDE.md) | Component API documentation |
| [Theme Customization](docs/THEME_CUSTOMIZATION.md) | Colors, fonts, gradients |
| [Image Guide](docs/IMAGE_GUIDE.md) | Image requirements |
| [Licensing](docs/LICENSING.md) | License terms |
| [AI Agent Guide](docs/AI_AGENT_GUIDE.md) | For AI customization |
| [Troubleshooting](docs/TROUBLESHOOTING.md) | Common issues |

---

## Support

### Getting Help

1. Read the documentation in the `docs/` directory
2. Check [TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md)
3. Open an issue on GitHub

### Reporting Issues

Please provide:
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Browser and OS version

---

## License

This template is available under two license types:

- **Regular License**: For single end product use
- **Extended License**: For multiple end products or SaaS use

See [docs/LICENSING.md](docs/LICENSING.md) for full terms.

---

## Credits

This template uses the following open-source projects:

- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [shadcn/ui](https://ui.shadcn.com/) - UI components
- [Radix UI](https://radix-ui.com/) - Headless UI primitives
- [Lucide Icons](https://lucide.dev/) - Icon library
- [Google Fonts](https://fonts.google.com/) - Inter & Playfair Display
- [Embla Carousel](https://www.emblica.com/) - Carousel library
- [Recharts](https://recharts.org/) - Charts
- [react-hook-form](https://react-hook-form.com/) - Form handling
- [Zod](https://zod.dev/) - Schema validation
- [next-themes](https://github.com/pacocoursey/next-themes) - Dark mode

---

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for version history.

---

Built with ❤️ for the travel industry
