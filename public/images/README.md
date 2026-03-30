# Images Directory

This directory contains all website images. Follow the guidelines below to add and organize your images.

---

## Quick Reference

| Category | Path | Naming | Size |
|----------|------|--------|------|
| Logo | `/` | `logo.png` | 200x200 |
| Hero | `/` | `hero-[1-4].webp` | 1920x1080 |
| Tours | `/tours/` | `tour-[id]-main.webp` | 800x600 |
| Camping | `/camping/` | `camping-[id]-main.webp` | 800x600 |
| Gallery | `/gallery/` | `[name].webp` | 1200x800 |

---

## Directory Structure

```
public/images/
├── logo.png                    # Site logo (200x200 PNG)
├── logo-horizontal.png         # Horizontal logo variant
│
├── hero-main.webp              # Hero image 1
├── slider-1.webp               # Hero slider
├── slider-2.jpeg
├── slider-3.jpeg
│
├── tours/                      # Tour images
│   ├── tour-[slug]-main.webp  # Main image (required)
│   └── tour-[slug]-1.webp      # Gallery images
│
├── camping/                    # Camping images
│   ├── camping-[slug]-main.webp
│   └── camping-[slug]-1.webp
│
└── gallery/                    # General gallery
    └── [name].webp
```

---

## Adding Images

### For Tours

1. Create directory: `public/images/tours/`
2. Add images with naming pattern:
   ```
   tour-[slug]-main.webp   # Main card image
   tour-[slug]-1.webp      # Gallery 1
   tour-[slug]-2.webp      # Gallery 2
   ```
3. Update `lib/tours-data.ts`:
   ```typescript
   image: "/images/tours/tour-[slug]-main.webp",
   gallery: [
     "/images/tours/tour-[slug]-1.webp",
     "/images/tours/tour-[slug]-2.webp",
   ]
   ```

### For Camping

1. Create directory: `public/images/camping/`
2. Add images with naming pattern:
   ```
   camping-[slug]-main.webp
   camping-[slug]-1.webp
   ```
3. Update `lib/camping-data.ts`:
   ```typescript
   image: "/images/camping/camping-[slug]-main.webp",
   gallery: [
     "/images/camping/camping-[slug]-1.webp",
   ]
   ```

---

## Recommended Image Sizes

| Use | Width | Height | Format |
|-----|-------|--------|--------|
| Hero Background | 1920px | 1080px | WebP |
| Tour Cards | 800px | 600px | WebP |
| Camping Cards | 800px | 600px | WebP |
| Gallery Large | 1200px | 800px | WebP |
| Gallery Thumb | 400px | 300px | WebP |
| Logo | 200px | 200px | PNG |

---

## Free Stock Images

Get high-quality travel images for free:

- **Unsplash**: https://unsplash.com
- **Pexels**: https://pexels.com
- **Pixabay**: https://pixabay.com

### Recommended Search Terms

**Travel/Adventure:**
- "desert landscape"
- "camping outdoors"
- "adventure travel"
- "mountain hiking"
- "sunset dunes"

**Hotels/Resorts:**
- "luxury hotel pool"
- "resort view"
- "glamping tent"

---

## Image Optimization

Before uploading, compress your images:

1. **Online tools:**
   - Squoosh.app (recommended)
   - TinyPNG.com
   - Compressor.io

2. **Recommended settings:**
   - WebP format
   - Quality: 75-85%
   - Max file size: 200KB for cards, 500KB for heroes

---

## Replacing Placeholders

### Hero Images

Edit `components/premium-hero-section.tsx`:

```typescript
const heroSliderImages = [
  { src: "/images/hero-1.webp", alt: "..." },
  { src: "/images/hero-2.webp", alt: "..." },
]
```

### Tour/Camping Images

1. Add images to the appropriate directory
2. Update the `image` and `gallery` fields in data files
3. Restart dev server

---

## Logo Setup

1. Replace `public/logo.png` with your logo
2. Recommended size: 200x200px
3. Use PNG with transparent background
4. For favicon generation, use https://realfavicongenerator.net

---

## Checklist

Before launching:

- [ ] All hero images are high quality
- [ ] Tour/camping images are compressed
- [ ] Logo displays correctly on all backgrounds
- [ ] Favicon works in all browsers
- [ ] No broken image links
- [ ] Images load quickly (check file sizes)

---

## Need Help?

See `docs/IMAGE_GUIDE.md` for detailed documentation.
