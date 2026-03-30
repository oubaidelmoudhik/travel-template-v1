# Quality Assurance Checklist

This checklist ensures the template is ready for distribution.

---

## Table of Contents

1. [Pre-Distribution Checklist](#pre-distribution-checklist)
2. [Post-Installation Checklist](#post-installation-checklist)
3. [Browser Testing Matrix](#browser-testing-matrix)
4. [Performance Checklist](#performance-checklist)
5. [Accessibility Checklist](#accessibility-checklist)

---

## Pre-Distribution Checklist

Complete this checklist before releasing the template.

### Configuration & Code

- [ ] All hardcoded values removed
- [ ] `lib/config.ts` is complete and properly typed
- [ ] `.env.example` includes all required variables
- [ ] Environment variables are prefixed with `NEXT_PUBLIC_`
- [ ] TypeScript compiles without errors (`npm run build`)
- [ ] No ESLint errors or warnings (`npm run lint`)
- [ ] All TypeScript interfaces are exported
- [ ] Component props are properly typed

### Content & Data

- [ ] No Morocco-specific content in source code
- [ ] No developer-specific URLs (devagency.ma, etc.)
- [ ] No personal email addresses in code
- [ ] Tour data uses generic placeholders
- [ ] Camping data uses generic placeholders
- [ ] Images use generic naming convention

### Legal & Documentation

- [ ] `LICENSE.md` exists at project root
- [ ] `README.md` is complete and accurate
- [ ] `CHANGELOG.md` exists with initial release
- [ ] Privacy Policy page exists (`app/privacy/page.tsx`)
- [ ] Terms of Service page exists (`app/terms/page.tsx`)
- [ ] All documentation files exist in `docs/`
- [ ] Builder credit is configurable (not hardcoded)
- [ ] License terms are clear and enforceable

### Assets & Images

- [ ] All placeholder images are present
- [ ] Images follow naming conventions
- [ ] Image paths match data files
- [ ] Logo file exists at `public/logo.png`
- [ ] Favicon files exist
- [ ] No broken image references

### Build & Deploy

- [ ] `npm run build` completes successfully
- [ ] No TypeScript errors
- [ ] No ESLint errors
- [ ] All pages render correctly
- [ ] API routes work (if any)
- [ ] Environment variables are documented

### Testing

- [ ] WhatsApp booking flow works
- [ ] Contact form submits correctly
- [ ] Language switcher toggles EN/ES
- [ ] Dark mode toggle works
- [ ] Mobile navigation works
- [ ] Image gallery opens correctly
- [ ] All internal links work
- [ ] All external links are functional

### Security

- [ ] No API keys in code
- [ ] No secrets in `.env.example`
- [ ] `.gitignore` excludes sensitive files
- [ ] No hardcoded credentials
- [ ] Dependencies are from trusted sources

---

## Post-Installation Checklist

This checklist is for buyers after they install the template.

### Initial Setup

- [ ] Run `npm install` successfully
- [ ] Copied `.env.example` to `.env.local`
- [ ] Updated `.env.local` with real values
- [ ] Ran `npm run setup` (if available)
- [ ] Verified site loads at localhost:3000

### Configuration

- [ ] Updated site name and tagline
- [ ] Updated contact email and phone
- [ ] Configured WhatsApp number and country code
- [ ] Added social media links
- [ ] Updated builder credit (or removed)

### Content

- [ ] Replaced logo with brand logo
- [ ] Updated hero images
- [ ] Customized tour data
- [ ] Customized camping data
- [ ] Updated translations (if needed)
- [ ] Added additional languages (if needed)

### Legal Pages

- [ ] Customized Privacy Policy
- [ ] Customized Terms of Service
- [ ] Added cookie consent (if required)
- [ ] Verified all legal links work
- [ ] Consulted legal professional

### Testing

- [ ] Tested WhatsApp booking flow
- [ ] Tested contact form submission
- [ ] Tested on mobile devices
- [ ] Tested dark mode
- [ ] Tested language switching
- [ ] Verified SEO metadata

### Deployment

- [ ] Deployed to Vercel/Netlify
- [ ] Added environment variables to host
- [ ] Verified production build
- [ ] Tested production site
- [ ] Set up analytics (optional)
- [ ] Set up error tracking (optional)

---

## Browser Testing Matrix

Test the template on these browsers and devices:

### Desktop Browsers

| Browser | Version | OS | Status |
|---------|---------|-----|--------|
| Chrome | Latest | Windows | ☐ |
| Chrome | Latest | macOS | ☐ |
| Firefox | Latest | Windows | ☐ |
| Firefox | Latest | macOS | ☐ |
| Safari | Latest | macOS | ☐ |
| Edge | Latest | Windows | ☐ |
| Opera | Latest | Windows | ☐ |

### Mobile Browsers

| Browser | Device | OS | Status |
|---------|--------|-----|--------|
| Safari | iPhone | iOS 17+ | ☐ |
| Chrome | Pixel | Android 14 | ☐ |
| Samsung Internet | Galaxy | Android | ☐ |

### Responsive Breakpoints

| Breakpoint | Width | Device | Status |
|------------|-------|--------|--------|
| Mobile | < 640px | Phone | ☐ |
| Tablet | 640px - 1024px | iPad | ☐ |
| Desktop | > 1024px | Laptop | ☐ |
| Large | > 1280px | Desktop | ☐ |

---

## Performance Checklist

### Lighthouse Scores (Target: 90+)

- [ ] Performance: 90+
- [ ] Accessibility: 90+
- [ ] Best Practices: 90+
- [ ] SEO: 90+

### Core Web Vitals

| Metric | Target | Status |
|--------|--------|--------|
| First Contentful Paint (FCP) | < 2.0s | ☐ |
| Largest Contentful Paint (LCP) | < 2.5s | ☐ |
| Time to Interactive (TTI) | < 3.8s | ☐ |
| Cumulative Layout Shift (CLS) | < 0.1 | ☐ |
| Total Blocking Time (TBT) | < 200ms | ☐ |

### Resource Optimization

- [ ] Images are compressed (WebP format)
- [ ] Images have appropriate sizes
- [ ] Fonts are preloaded
- [ ] JavaScript is minified
- [ ] CSS is minified
- [ ] No render-blocking resources
- [ ] Lazy loading for below-fold images

### Bundle Size

| Metric | Target | Status |
|--------|--------|--------|
| First Load JS | < 200KB | ☐ |
| Largest Component | < 50KB | ☐ |
| Total CSS | < 50KB | ☐ |

---

## Accessibility Checklist

### Keyboard Navigation

- [ ] All interactive elements are focusable
- [ ] Focus order is logical
- [ ] Focus is visible (outline)
- [ ] Tab key navigates correctly
- [ ] Escape key closes modals
- [ ] Enter key activates buttons

### Screen Reader

- [ ] All images have alt text
- [ ] Form inputs have labels
- [ ] Buttons have accessible names
- [ ] Headings are in order (h1 → h2 → h3)
- [ ] Landmark roles are used
- [ ] Skip link provided

### Color & Contrast

- [ ] Text contrast ratio ≥ 4.5:1
- [ ] Large text contrast ratio ≥ 3:1
- [ ] Interactive elements distinguishable
- [ ] No color-only information
- [ ] Dark mode has good contrast

### Forms

- [ ] Labels are associated with inputs
- [ ] Error messages are clear
- [ ] Required fields are marked
- [ ] Form can be completed with keyboard

---

## SEO Checklist

### Meta Tags

- [ ] Title tag is set per page
- [ ] Meta description is set per page
- [ ] Open Graph tags are present
- [ ] Twitter Card tags are present
- [ ] Canonical URLs are set
- [ ] Language alternates are specified

### Content

- [ ] Headings are used correctly
- [ ] Content is unique
- [ ] Keywords are naturally used
- [ ] Internal links work
- [ ] External links open correctly

### Technical

- [ ] Sitemap.xml exists (optional)
- [ ] robots.txt exists (optional)
- [ ] SSL certificate installed
- [ ] Mobile-friendly
- [ ] Page load time < 3s

---

## Pre-Release Verification

Before releasing to marketplace:

### Final Checks

- [ ] All items in Pre-Distribution Checklist are complete
- [ ] Documentation is accurate and complete
- [ ] No placeholder text visible to users
- [ ] All features documented
- [ ] Support contact is working
- [ ] License terms are clear

### Marketplace-Specific (if applicable)

- [ ] Screenshots meet requirements
- [ ] Demo site is working
- [ ] Description is compelling
- [ ] Tags/keywords are optimized
- [ ] Price is competitive

### Final Testing

- [ ] Tested on fresh clone
- [ ] Tested on production build
- [ ] Tested on mobile
- [ ] Tested booking flows
- [ ] Verified all links
- [ ] Checked for console errors

---

## Issue Tracking

Use this section to track any issues found during QA:

| Issue | Severity | Status | Notes |
|-------|----------|--------|-------|
| | | | |
| | | | |
| | | | |
| | | | |

---

## Sign-Off

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Developer | | | |
| QA | | | |
| Product | | | |

---

*Last updated: February 2025*
