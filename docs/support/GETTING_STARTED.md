# Getting Started Guide

Welcome to the Travel Template! This guide will help you set up and customize your travel booking website.

---

## Quick Start (30 Minutes)

### Step 1: Installation (5 minutes)

```bash
# Clone or download the template
git clone <repository-url>
cd travel-template

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
```

### Step 2: Configuration (10 minutes)

1. Open `.env.local` and update:
   - `NEXT_PUBLIC_SITE_NAME` - Your company name
   - `NEXT_PUBLIC_SITE_URL` - Your website URL
   - `NEXT_PUBLIC_CONTACT_EMAIL` - Your email
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` - Your WhatsApp number

2. Or use the interactive setup:
   ```bash
   npm run setup
   ```

### Step 3: Run Development Server (2 minutes)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Step 4: First Customizations (10 minutes)

1. **Update the Logo**
   - Replace `public/logo.png` with your logo
   - Recommended size: 200x200px PNG

2. **Add Your Images**
   - Replace hero images in `components/premium-hero-section.tsx`
   - Add tour images to `public/images/tours/`
   - Add camping images to `public/images/camping/`

3. **Update Tours Data**
   - Edit `lib/tours-data.ts`
   - Follow the existing format

4. **Update Camping Data**
   - Edit `lib/camping-data.ts`
   - Follow the existing format

---

## First Hour Checklist

Complete these customizations within your first hour:

### Branding
- [ ] Updated site name and tagline
- [ ] Replaced logo
- [ ] Updated contact information
- [ ] Added social media links

### Content
- [ ] Replaced hero images
- [ ] Customized tour data
- [ ] Customized camping data
- [ ] Updated translations (if needed)

### Legal
- [ ] Customized Privacy Policy page
- [ ] Customized Terms of Service page
- [ ] Added cookie consent (if required)

### Testing
- [ ] Tested WhatsApp booking flow
- [ ] Tested contact form
- [ ] Verified mobile responsiveness
- [ ] Tested language switching

---

## Common First-Time Issues

### Issue: Page looks broken

**Solution:**
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
npm run dev
```

### Issue: Images not loading

**Solution:**
1. Check image file exists in `public/images/`
2. Verify path in data file matches exactly
3. Restart development server

### Issue: WhatsApp link doesn't work

**Solution:**
1. Check WhatsApp number in `.env.local`
2. Ensure no + sign or spaces in number
3. Country code should be separate (e.g., `1` not `+1`)

### Issue: TypeScript errors

**Solution:**
```bash
# Check TypeScript
npx tsc --noEmit

# Fix any errors shown
```

---

## Next Steps

After initial setup, explore these topics:

1. **Theme Customization**
   - Read `docs/THEME_CUSTOMIZATION.md`
   - Change colors, fonts, gradients

2. **Adding Languages**
   - Read `docs/CONFIGURATION.md`
   - Add French, German, etc.

3. **Component Customization**
   - Read `docs/COMPONENT_GUIDE.md`
   - Modify components as needed

4. **Deployment**
   - Read `README.md` deployment section
   - Deploy to Vercel or Netlify

---

## Documentation Map

| Document | When to Read |
|----------|-------------|
| README.md | First time, quick overview |
| Getting Started | First hour, setup |
| Configuration | Customizing settings |
| Component Guide | Building features |
| Theme Customization | Changing appearance |
| Troubleshooting | When something breaks |
| FAQ | Common questions |

---

## Video Tutorials

See `docs/support/VIDEO_TUTORIALS.md` for recommended video guides.

---

## Getting Help

If you're stuck:

1. Check the [Troubleshooting Guide](docs/TROUBLESHOOTING.md)
2. Search the [FAQ](docs/support/FAQ.md)
3. Review relevant documentation
4. Contact support

---

*Ready to build your travel website!*
