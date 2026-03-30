# Terms of Use

This document provides guidelines for properly using the Travel Template.

---

## Table of Contents

1. [Proper Usage](#proper-usage)
2. [Required Modifications](#required-modifications)
3. [Prohibited Uses](#prohibited-uses)
4. [Intellectual Property](#intellectual-property)
5. [Third-Party Components](#third-party-components)
6. [Updates](#updates)
7. [Support](#support)

---

## Proper Usage

### Allowed Uses

The Travel Template may be used for:

| Use Case | License Type |
|----------|--------------|
| Personal travel agency website | Regular |
| Client project (one project per license) | Regular |
| Multiple client projects | Extended |
| SaaS travel booking platform | Extended |
| White-label deployment | Extended |

### Proper Attribution

**Regular License Holders:**
- Builder credit must remain in the footer
- Credit can be updated to include your agency name alongside the builder credit
- Credit removal requires Extended License

**Extended License Holders:**
- Builder credit removal is allowed
- You may replace with your own branding

---

## Required Modifications

Before deploying the template, you MUST:

### 1. Update Contact Information

Edit `.env.local`:
```bash
NEXT_PUBLIC_CONTACT_EMAIL="your-real-email@domain.com"
NEXT_PUBLIC_CONTACT_PHONE="your-real-phone"
NEXT_PUBLIC_WHATSAPP_NUMBER="your-real-whatsapp"
```

### 2. Replace Placeholder Images

1. Add your own images to `public/images/`
2. Update tour/camping data with new image paths
3. Replace logo with your brand logo
4. Update hero slider images

### 3. Customize Tours and Camping Data

Edit `lib/tours-data.ts`:
- Update tour names, descriptions, itineraries
- Update pricing and availability
- Add your specific tour details

Edit `lib/camping-data.ts`:
- Update experience names and locations
- Customize activities and features
- Update pricing

### 4. Update Translations

Edit `lib/translations.ts`:
- Customize all text for your business
- Add additional languages if needed
- Update all marketing copy

### 5. Create Legal Pages

You MUST create and customize:
- **Privacy Policy** - `app/privacy/page.tsx`
- **Terms of Service** - `app/terms/page.tsx`

These must reflect your actual data practices and comply with applicable laws.

---

## Prohibited Uses

### You May NOT:

| Prohibited Use | Reason |
|---------------|--------|
| Resell as-is | Creates competing marketplace |
| Distribute source code | Violates license terms |
| Create template generators | Competing product |
| Remove license comments | Violates agreement |
| Use without license | Copyright infringement |

### Examples of Violations

❌ **Do not do these:**
- Upload to ThemeForest or similar marketplaces
- Create a "free template" version
- Build a SaaS that resells this template
- Offer this as a "customizable option" in your services without proper licensing

---

## Intellectual Property

### What You Own

After customization, you own:
- Your specific content and text
- Your images and media
- Your customizations and modifications
- Your end product (the customized website)

### What You Don't Own

You do not own:
- The original template code structure
- The shadcn/ui component library (MIT licensed)
- The Radix UI primitives (MIT licensed)
- The Lucide Icons library (ISC licensed)

---

## Third-Party Components

### Open Source Components

This template uses these open-source libraries:

| Library | Version | License | URL |
|---------|---------|---------|-----|
| Next.js | 15.x | MIT | nextjs.org |
| React | 19.x | MIT | react.dev |
| Tailwind CSS | 3.4.x | MIT | tailwindcss.com |
| shadcn/ui | - | MIT | ui.shadcn.com |
| Radix UI | - | MIT | radix-ui.com |
| Lucide Icons | 0.454.x | ISC | lucide.dev |

### Font Licenses

| Font | License | Usage |
|------|---------|-------|
| Inter | OFL | Body text |
| Playfair Display | OFL | Headings |

---

## Updates

### Update Policy

- **Regular License**: Updates for 6 months
- **Extended License**: Lifetime updates

### How to Update

1. Backup your customizations
2. Download new version
3. Merge changes manually or use version control
4. Test thoroughly before deployment

### Breaking Changes

Major version updates may include breaking changes. Migration guides will be provided.

---

## Support

### Getting Help

1. Review documentation in `docs/`
2. Check troubleshooting guide
3. Contact support with:
   - License purchase email
   - Issue description
   - Steps to reproduce
   - Screenshots

### What Support Covers

✅ **Included:**
- Bug fixes in original code
- Installation assistance
- Basic configuration help
- Compatibility issues

❌ **Not Included:**
- Custom feature development
- Content creation
- SEO optimization
- Hosting setup

---

## Compliance Checklist

Before launching your site:

- [ ] Purchased appropriate license
- [ ] Updated all contact information
- [ ] Replaced all placeholder images
- [ ] Customized tour/camping data
- [ ] Updated translations
- [ ] Created Privacy Policy page
- [ ] Created Terms of Service page
- [ ] Implemented cookie consent (if required)
- [ ] Added Google Analytics/Tag Manager (optional)
- [ ] Tested all booking flows
- [ ] Verified mobile responsiveness

---

## Contact

For questions about usage:
- Email: [your-email@domain.com]
- Documentation: See `docs/` directory

---

**Disclaimer:** This document provides general guidance. Consult legal professionals for jurisdiction-specific compliance requirements.
