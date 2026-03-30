# Frequently Asked Questions

Common questions about the Travel Template.

---

## Installation

### Q: I'm getting npm install errors

**A:** Try these solutions:

```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and reinstall
rm -rf node_modules
npm install

# Use legacy peer deps if needed
npm install --legacy-peer-deps
```

### Q: What Node.js version do I need?

**A:** Node.js 18.17 or later is required. Check your version:
```bash
node -v
```

### Q: Can I use pnpm or yarn?

**A:** Yes, the template works with any npm-compatible package manager:
```bash
pnpm install
# or
yarn install
```

---

## Configuration

### Q: How do I change the WhatsApp number?

**A:** Update your `.env.local`:
```bash
NEXT_PUBLIC_WHATSAPP_NUMBER="1234567890"
NEXT_PUBLIC_WHATSAPP_COUNTRY_CODE="1"
```

Note: No + sign or spaces allowed.

### Q: How do I add a new language?

**A:** 
1. Add translations to `lib/translations.ts`
2. Add language to `contexts/language-context.tsx`
3. Update language switcher component if needed

### Q: Can I use email instead of WhatsApp?

**A:** Yes! Edit `lib/booking-config.ts`:
```typescript
bookingConfig.method = "email"
```

Then configure your email settings.

### Q: How do I change the logo?

**A:**
1. Replace `public/logo.png` with your logo
2. Recommended size: 200x200px PNG with transparency
3. For horizontal logo, also update `public/logo-horizontal.png`

---

## Customization

### Q: How do I change colors?

**A:** Edit `app/globals.css`:
```css
:root {
  --color-primary: #your-color;
  --color-secondary: #your-color;
}
```

See `docs/THEME_CUSTOMIZATION.md` for pre-built color schemes.

### Q: How do I add a new tour?

**A:**
1. Open `lib/tours-data.ts`
2. Copy an existing tour object
3. Update the fields (id, title, images, etc.)
4. Add images to `public/images/tours/`

### Q: How do I remove the builder credit?

**A:**
1. For Regular License: Keep the credit
2. For Extended License: Set `showBuilderCredit: false` in footer props
3. Or update `lib/config.ts` builder section

### Q: Can I use this for a different type of business?

**A:** Yes! The template is designed for travel but can be adapted for:
- Hotels and resorts
- Activity booking
- Event planning
- Photography services
- And more!

---

## Images

### Q: What image formats are supported?

**A:** Recommended formats:
- **WebP** - Best quality/size ratio (preferred)
- **JPEG** - Good for photos
- **PNG** - Logos and graphics with transparency

### Q: Where do I get free stock images?

**A:**
- [Unsplash](https://unsplash.com) - High-quality free photos
- [Pexels](https://pexels.com) - Free stock photos
- [Pixabay](https://pixabay.com) - Free images and videos

### Q: My images aren't showing

**A:** Check:
1. File exists in `public/images/`
2. Path matches exactly (check case sensitivity)
3. File extension is correct
4. Server has been restarted

---

## Deployment

### Q: Can I deploy to Netlify instead of Vercel?

**A:** Yes! See `README.md` for Netlify deployment steps.

### Q: Do I need a server?

**A:** No! The template works great as a static site. Just run:
```javascript
// next.config.mjs
const nextConfig = {
  output: 'export',
}
```

### Q: How do I set up a custom domain?

**A:** For Vercel:
1. Import project to Vercel
2. Go to Settings → Domains
3. Add your domain
4. Update DNS records as shown

---

## Troubleshooting

### Q: Build fails with TypeScript errors

**A:** Run type check:
```bash
npx tsc --noEmit
```

Fix any errors shown, or add type annotations if needed.

### Q: Page has layout shift on load

**A:** Add explicit dimensions to images:
```tsx
<Image
  src="/image.webp"
  width={800}
  height={600}
  alt="Description"
/>
```

### Q: Dark mode isn't working

**A:** Ensure:
1. ThemeProvider is wrapping the app
2. CSS variables are defined in `.dark` selector
3. Browser has toggled dark mode

### Q: Language switcher isn't saving

**A:** Check:
1. localStorage is not blocked
2. Language context is properly implemented
3. No JavaScript errors in console

---

## Licensing

### Q: Can I use this for a client project?

**A:** 
- Regular License: Yes, for one client
- Extended License: Yes, for unlimited clients

### Q: Can I remove the footer credit?

**A:** With Regular License: No. With Extended License: Yes.

### Q: Do I need to credit shadcn/ui?

**A:** No, but their MIT license should remain in component files.

---

## Support

### Q: How do I get support?

**A:** 
1. Email: contact@example.com
2. Include: Purchase email, issue description, screenshots
3. Response time: Within 48 hours

### Q: What's covered by support?

**A:** 
- ✅ Bug fixes in original code
- ✅ Installation help
- ✅ Basic configuration questions
- ✅ Compatibility issues

- ❌ Custom feature development
- ❌ Content creation
- ❌ SEO optimization
- ❌ Hosting setup

---

## Still Have Questions?

1. Search existing documentation
2. Check troubleshooting guides
3. Contact support with:
   - Purchase email
   - Issue description
   - Steps to reproduce
   - Screenshots if applicable
