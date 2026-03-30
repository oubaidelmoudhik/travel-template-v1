# Screenshot Guide

This guide covers how to capture and prepare screenshots for marketplace listings and documentation.

---

## Required Screenshots

### Minimum Requirements

At minimum, capture these screenshots:

1. **Homepage (Desktop)** - 1920x1080px
2. **Tours Listing** - 1920x1080px
3. **Tour Detail Page** - 1920x1080px
4. **Camping Listing** - 1920x1080px
5. **Contact Page** - 1920x1080px

### Recommended Additional Screenshots

6. **Mobile Homepage** - 375x812px
7. **Mobile Navigation**
8. **Dark Mode Variant**
9. **Hero Slider Animation**
10. **Image Gallery Lightbox**
11. **Booking Sidebar**
12. **Language Switcher**

---

## Screenshot Specifications

### Desktop Screenshots

| Requirement | Value |
|-------------|-------|
| Minimum Width | 1920px |
| Recommended Width | 2560px |
| Height | Variable (capture full page) |
| Format | PNG or WebP |
| Quality | Lossless or 90%+ |
| Background | Transparent or solid color |

### Mobile Screenshots

| Requirement | Value |
|-------------|-------|
| Width | 375px (iPhone) or 390px |
| Height | Variable |
| Format | PNG or WebP |
| Device Frame | Optional |
| Status Bar | Optional |

### Thumbnail Screenshots

| Requirement | Value |
|-------------|-------|
| Width | 800px |
| Format | JPEG |
| Quality | 80-85% |
| Aspect Ratio | 16:9 recommended |

---

## Tools & Methods

### Chrome DevTools (Recommended)

1. Open Chrome DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M / Cmd+Shift+M)
3. Select device or enter custom dimensions
4. Set scale to 100%
5. Take screenshot using browser extension or page.capture()

### Screenshot Extensions

| Extension | Platform | Features |
|-----------|----------|----------|
| Full Page Screen Capture | Chrome | Full page, visible, region |
| Awesome Screenshot | Chrome, Firefox | Annotations, full page |
| Lightshot | Windows, Mac | Quick region capture |
| CloudApp | Mac | GIF, video, screenshots |

### Online Services

| Service | URL | Use Case |
|---------|-----|----------|
| urlbox.io | urlbox.io | Automated screenshots |
| screenshot.guru | screenshot.guru | Quick URL screenshots |
| htmlcsstoimage | htmlcsstoimage.com | Programmatic capture |

---

## Directory Structure

Create this structure for organizing screenshots:

```
public/screenshots/
├── README.md              # This file
│
├── desktop/               # Desktop screenshots
│   ├── homepage.png
│   ├── tours-listing.png
│   ├── tour-detail.png
│   ├── camping-listing.png
│   ├── camping-detail.png
│   ├── contact.png
│   └── about.png
│
├── mobile/               # Mobile screenshots
│   ├── homepage.png
│   ├── navigation.png
│   └── tours-listing.png
│
├── dark-mode/             # Dark mode screenshots
│   ├── homepage.png
│   └── tours-listing.png
│
└── thumbnails/            # Marketplace thumbnails
    ├── thumbnail-1.jpg
    ├── thumbnail-2.jpg
    └── thumbnail-3.jpg
```

---

## Capture Instructions

### Desktop Homepage

1. Navigate to homepage
2. Set viewport to 1920x1080
3. Scroll to bottom to capture full page OR capture viewport only
4. Save as `homepage.png`

### Mobile Homepage

1. Open responsive mode
2. Select iPhone X (375x812) or iPhone 12 (390x844)
3. Capture viewport
4. Save as `homepage-mobile.png`

### Full Page Capture

For capturing entire scrollable page:

1. Use Full Page Screen Capture extension
2. Or use this JavaScript bookmarklet:

```javascript
javascript:(function(){
  html2canvas(document.body).then(canvas => {
    canvas.style.maxWidth = '100%';
    document.body.appendChild(canvas);
  });
})();
```

---

## Image Optimization

### Compression Settings

| Format | Quality | Use Case |
|--------|---------|----------|
| PNG | Lossless | Screenshots with text |
| JPEG | 85-90% | Photos, gradients |
| WebP | 80-85% | Modern format, smaller size |

### Recommended Tools

- **TinyPNG** - Easy batch compression
- **Squoosh** - Browser-based, excellent quality
- **ImageMagick** - Command line
- **Sharp** - Node.js programmatic

### Size Targets

| Image Type | Max File Size |
|------------|---------------|
| Thumbnail | 100KB |
| Desktop Screenshot | 500KB |
| Mobile Screenshot | 150KB |

---

## Presentation Tips

### Browser Chrome

**Option 1: Hide Browser Chrome**
- Use responsive mode to show mobile view
- Capture in device frame

**Option 2: Show Minimal Chrome**
- Use incognito/private mode
- Remove extensions from view
- Use minimal bookmark bar

### Device Frames

Add device frames for better presentation:

- **BrowserFrame.com** - Add browser chrome
- **Mockuphone.com** - Add phone frames
- **shots.so** - Multiple frame options

### Backgrounds

- Use neutral backgrounds (white, gray, or your brand color)
- Consider adding subtle gradient
- Ensure contrast with browser

---

## Marketplace-Specific Requirements

### ThemeForest

- Minimum 5 screenshots
- 1920x1080px recommended
- No browser chrome preferred
- Show key features
- Include responsive views

### Gumroad

- 3-5 screenshots
- 1200x630px recommended
- Clear, high-quality
- Professional appearance

### LemonSqueezy

- 2-4 screenshots
- 1200x630px recommended
- Mobile and desktop
- Show value proposition

---

## Screenshot Checklist

Before using screenshots:

- [ ] All images are high resolution
- [ ] No placeholder or demo text visible
- [ ] No browser extensions visible
- [ ] Content is appropriate for marketplace
- [ ] Images are compressed appropriately
- [ ] File names are descriptive
- [ ] Alt text is added to all images

---

## Caption Ideas

Use these captions for marketplace listings:

| Screenshot | Caption |
|------------|---------|
| Homepage | Modern, responsive homepage with hero slider |
| Tours Listing | Browse and filter available tours |
| Tour Detail | Detailed tour information with booking sidebar |
| Camping Listing | Discover unique camping experiences |
| Contact | Easy booking via WhatsApp or email |
| Mobile | Fully responsive mobile experience |
| Dark Mode | Built-in dark mode support |

---

## Resources

- [Can I Use](https://caniuse.com/) - Browser compatibility
- [Browser Frames](https://browserframe.com/) - Add browser chrome
- [Squoosh](https://squoosh.app/) - Image compression
- [Responsinator](https://www.responsinator.com/) - Responsive preview

---

*Last updated: February 2025*
