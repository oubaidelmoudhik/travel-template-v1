# Image Guide

This guide covers image requirements, naming conventions, and optimization for the Travel Template.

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

## Directory Structure

```
public/images/
├── logo.png                    # Site logo
├── logo-horizontal.png         # Horizontal logo variant
├── placeholder-logo.png        # Placeholder logo
│
├── hero-main.webp              # Hero image 1
├── slider-1.webp               # Hero slider image 1
├── slider-2.jpeg               # Hero slider image 2
├── slider-3.jpeg               # Hero slider image 3
│
├── tours/                      # Tour images
│   ├── tour-[id]-main.webp    # Main tour image
│   ├── tour-[id]-1.webp       # Gallery image 1
│   ├── tour-[id]-2.webp       # Gallery image 2
│   └── ...
│
├── camping/                    # Camping images
│   ├── camping-[id]-main.webp # Main camping image
│   ├── camping-[id]-1.webp    # Gallery image 1
│   └── ...
│
└── gallery/                    # General gallery images
    ├── [name].jpeg
    ├── [name].webp
    └── ...
```

---

## Image Naming Conventions

### Tour Images

```
格式: tour-[id]-main.webp
示例: tour-classic-desert-tour-main.webp

格式: tour-[id]-[number].webp
示例: tour-classic-desert-tour-1.webp
示例: tour-classic-desert-tour-2.webp
```

### Camping Images

```
格式: camping-[id]-main.webp
示例: camping-desert-oasis-camp-main.webp

格式: camping-[id]-[number].webp
示例: camping-desert-oasis-camp-1.webp
```

### Hero Slider Images

```
格式: hero-[number].webp
示例: hero-1.webp
示例: hero-2.webp
示例: hero-3.webp
示例: hero-4.webp
```

---

## Image Optimization Guidelines

### Recommended Formats

| Format | Use Case | Compression |
|--------|----------|-------------|
| **WebP** | Recommended for all images | 25-35% smaller than JPEG |
| **JPEG** | Photos, complex images | Good quality at 80% |
| **PNG** | Logos, graphics with transparency | Lossless |

### Compression Tools

- [Squoosh](https://squoosh.app/) - Browser-based, excellent quality
- [TinyPNG](https://tinypng.com/) - Easy batch compression
- [ImageMagick](https://imagemagick.org/) - Command line
- [Sharp](https://sharp.pixelplumbing.com/) - Node.js library

### Recommended Compression Settings

**WebP:**
- Quality: 75-85%
- Lossy compression preferred

**JPEG:**
- Quality: 75-85%
- Progressive encoding enabled

### Size Limits

| Image Type | Max File Size | Reason |
|-----------|--------------|--------|
| Hero/Background | 500KB | Fast initial load |
| Cards/Listings | 150KB | Grid performance |
| Gallery Thumbnails | 100KB | Fast browsing |
| Logos/Icons | 50KB | Instant display |

---

## Using Next.js Image Component

The template uses `next/image` for optimized images:

```tsx
import Image from 'next/image'

// Standard usage
<Image
  src="/images/tours/my-tour.webp"
  alt="Tour description"
  width={800}
  height={600}
/>

// With fill
<Image
  src="/images/tours/my-tour.webp"
  alt="Tour description"
  fill
  className="object-cover"
/>

// Priority loading for hero
<Image
  src="/images/hero-1.webp"
  alt="Hero"
  priority
  fill
/>
```

### Image Component Benefits

- Automatic lazy loading
- Automatic format conversion (WebP/AVIF)
- Responsive srcset generation
- Blur placeholder support
- Layout shift prevention

---

## Logo Requirements

### Primary Logo

- **File:** `public/logo.png`
- **Size:** 200x200px (displayed at various sizes)
- **Format:** PNG with transparency
- **Background:** Transparent (not white)
- **Minimum resolution:** 400x400px source

### Horizontal Logo Variant

- **File:** `public/logo-horizontal.png`
- **Aspect ratio:** 3:1 or 4:1
- **Format:** PNG with transparency

### Favicon

Generate all favicon sizes at [RealFaviconGenerator](https://realfavicongenerator.net/):

1. Upload your logo (minimum 512x512px)
2. Select platforms (iOS, Android, Windows)
3. Download and extract to `public/`
4. Replace existing favicon files

**Required files:**
- `favicon.ico` - Legacy browsers
- `favicon-16x16.png` - Small screens
- `favicon-32x32.png` - Regular screens
- `apple-touch-icon.png` - iOS home screen

---

## Placeholder Images

### Free Stock Image Sources

| Source | URL | License |
|--------|-----|---------|
| Unsplash | unsplash.com | Free to use |
| Pexels | pexels.com | Free to use |
| Pixabay | pixabay.com | Free to use |
| Burst (Shopify) | burst.shopify.com | Free to use |

### Recommended Search Terms

**Travel/Adventure:**
- "desert landscape"
- "camping outdoors"
- "adventure travel"
- "mountain vista"
- "sunset dunes"

**Hotels/Accommodation:**
- "luxury hotel"
- "resort pool"
- "glamping"

### Example Image URLs (Unsplash)

```
https://images.unsplash.com/photo-1509316785289-025f5b846b35  (desert dunes)
https://images.unsplash.com/photo-1504280390367-361c6d9f38f4  (camping)
https://images.unsplash.com/photo-1469474968028-56623f02e42e  (mountain)
https://images.unsplash.com/photo-1520250497591-112f2f40a3f4  (resort)
```

---

## Image Checklist

Before launching, ensure:

- [ ] All images are compressed
- [ ] WebP format used where supported
- [ ] Alt text added to all images
- [ ] No broken image links
- [ ] Hero images load quickly (lazy load or priority)
- [ ] Logo displays correctly on all backgrounds
- [ ] Favicon works in all browsers
- [ ] Apple touch icon works on iOS

---

## Common Issues

### Image Not Loading

1. Check file path is correct
2. Verify file exists in `public/images/`
3. Ensure file extension matches (`.webp` vs `.jpeg`)
4. Clear Next.js cache: `rm -rf .next`

### Poor Image Quality

1. Use higher quality source images
2. Increase compression quality
3. Use WebP format
4. Check display size vs image size match

### Layout Shift

1. Always specify width and height
2. Use `aspect-ratio` CSS property
3. Enable blur placeholder
4. Set `priority` for above-fold images

---

## Next Steps

- Update hero images in `components/hero-slider.tsx`
- Add tour images to `lib/tours-data.ts`
- Add camping images to `lib/camping-data.ts`
- Generate favicons at [RealFaviconGenerator](https://realfavicongenerator.net/)
