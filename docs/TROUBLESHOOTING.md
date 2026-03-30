# Troubleshooting Guide

This guide covers common issues and their solutions. For additional help, see [Configuration Guide](CONFIGURATION.md) or contact support.

---

## Table of Contents

1. [Installation Issues](#installation-issues)
2. [Build Errors](#build-errors)
3. [Runtime Errors](#runtime-errors)
4. [Image Issues](#image-issues)
5. [Configuration Issues](#configuration-issues)
6. [Deployment Issues](#deployment-issues)
7. [Debug Checklist](#debug-checklist)

---

## Installation Issues

### npm install fails

**Error:**
```
npm ERR! code CERT_HAS_EXPIRED
npm ERR! request to https://registry.npmjs.org/... failed
```

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Try again
npm install

# Or use a different registry
npm install --registry=https://registry.npmmirror.com
```

### Missing peer dependencies

**Error:**
```
npm WARN deprecated peer dependencies
```

**Solution:**
```bash
# Install with legacy peer deps
npm install --legacy-peer-deps

# Or update conflicting packages
npm update
```

### Node.js version mismatch

**Error:**
```
error engine.jsnext@15 requires node@>=18.17
```

**Solution:**
```bash
# Check Node version
node -v

# Update Node (using nvm)
nvm install 20
nvm use 20

# Or using n
npx n 20
```

---

## Build Errors

### TypeScript errors

**Error:**
```
Type 'string | undefined' is not assignable to type 'string'
```

**Solution:**
1. Check the error location and line number
2. Ensure required fields have values
3. Add type guards or default values:

```typescript
// Before (error)
const name = data.title.en

// After (fixed)
const name = data.title?.en ?? "Default Title"
```

### Module not found

**Error:**
```
Module not found: Can't resolve '@/components/...'
```

**Solution:**
```bash
# Clear Next.js cache
rm -rf .next

# Check tsconfig.json path aliases
# Should have: "@/*": ["./*"]

# Rebuild
npm run build
```

### Tailwind classes not working

**Error:**
```
className "bg-custom-primary" does not exist
```

**Solution:**
1. Check `tailwind.config.ts` extends theme
2. Ensure class name matches CSS variable name
3. Rebuild Tailwind:
```bash
npm run build
```

---

## Runtime Errors

### Hydration mismatch

**Error:**
```
Hydration failed because the initial UI does not match what was rendered on the server
```

**Common causes:**
1. Conditional rendering based on browser-only APIs
2. Date/time formatting
3. Random values

**Solution:**
```typescript
// Use useEffect for browser-only code
"use client"

import { useState, useEffect } from "react"

export function MyComponent() {
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])
  
  if (!mounted) return <Loading />
  
  return <ClientOnlyContent />
}
```

### Component not found

**Error:**
```
Cannot find module '@/components/...'
```

**Solution:**
1. Check the file exists
2. Verify export is correct:
```typescript
// components/my-component.tsx
export function MyComponent() { ... }

// OR named export
export { MyComponent }
```
3. Check import path matches file location

### Form submission fails

**Error:**
```
Form submission error
```

**Solutions:**
1. Verify WhatsApp number is correct in config
2. Check WhatsApp URL format: `https://wa.me/1XXXXXXXXXX`
3. Ensure country code and number have no spaces or + sign

---

## Image Issues

### Image not loading

**Error:**
```
Image not displaying
```

**Debug steps:**
1. Check file exists in `public/images/`
2. Verify path in data file matches actual file
3. Check file extension (`.webp` vs `.jpeg`)
4. Clear cache and refresh

```bash
# Clear Next.js cache
rm -rf .next

# Also clear browser cache
# Ctrl+Shift+R (Windows/Linux)
# Cmd+Shift+R (Mac)
```

### Wrong image size

**Issue:**
Images appear blurry or too large

**Solution:**
1. Use appropriate image sizes (see [IMAGE_GUIDE.md](IMAGE_GUIDE.md))
2. Specify width/height in Image component:
```tsx
<Image
  src="/images/tour.webp"
  width={800}
  height={600}
  alt="Tour"
/>
```

### Layout shift

**Issue:**
Page jumps when images load

**Solution:**
```tsx
<Image
  src="/images/tour.webp"
  width={800}
  height={600}
  priority  // For above-fold images
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,..."
/>
```

---

## Configuration Issues

### WhatsApp link not working

**Error:**
```
WhatsApp opens with wrong number
```

**Solution:**
1. Check `.env.local` values:
```bash
NEXT_PUBLIC_WHATSAPP_NUMBER="1234567890"  # No spaces, no +
NEXT_PUBLIC_WHATSAPP_COUNTRY_CODE="1"     # No +
```

2. Verify in `lib/config.ts`:
```typescript
contact: {
  whatsapp: "1234567890",      // No +
  countryCode: "1",            // No +
}
```

3. Expected URL format: `https://wa.me/11234567890`

### Contact info not updating

**Issue:**
Changes to `.env.local` not appearing

**Solution:**
1. Restart development server:
```bash
# Stop server (Ctrl+C)
# Start again
npm run dev
```

2. Check file name is exactly `.env.local` (not `.env`)

### Language switcher not persisting

**Issue:**
Language resets on page reload

**Solution:**
1. Check localStorage is accessible
2. Check language-context.tsx saves to localStorage
3. Verify initial state reads from localStorage

---

## Deployment Issues

### Vercel deployment fails

**Common causes:**
1. Build command incorrect
2. Environment variables missing
3. Node version mismatch

**Solution:**
1. Set build command: `npm run build`
2. Set install command: `npm install`
3. Add environment variables in Vercel dashboard
4. Set Node version: `18.x` or higher

### Static export issues

**Issue:**
Using `output: 'export'` but pages don't work

**Solution:**
1. Ensure no server-only features:
   - No `cookies()` or `headers()` in pages
   - No API routes (or move to separate app)
2. Set `images: { unoptimized: true }`
3. Check `_next/static` paths

### Environment variables not working in production

**Issue:**
Config shows default values instead of environment variables

**Solution:**
1. Verify variable names start with `NEXT_PUBLIC_`
2. Add variables in deployment platform dashboard
3. Redeploy after adding variables
4. Check for typos in variable names

---

## Debug Checklist

Run through this checklist when encountering issues:

### General
- [ ] `.env.local` file exists
- [ ] All dependencies installed (`npm install` completed)
- [ ] Node.js version is 18.17+
- [ ] No TypeScript errors (`npx tsc --noEmit`)
- [ ] No ESLint errors (`npm run lint`)

### Build
- [ ] `npm run build` completes successfully
- [ ] Clear cache: `rm -rf .next`
- [ ] No import errors
- [ ] All images exist in `public/`

### Runtime
- [ ] Server started with `npm run dev`
- [ ] Browser console has no errors
- [ ] Network tab shows no 404s
- [ ] Environment variables loaded

### Configuration
- [ ] `NEXT_PUBLIC_*` prefix for browser variables
- [ ] No `+` in phone numbers
- [ ] No spaces in phone numbers
- [ ] File paths match actual files

---

## Getting Help

If you can't resolve the issue:

1. Search existing [GitHub Issues](https://github.com/your-repo/issues)
2. Check [Stack Overflow](https://stackoverflow.com/) with tag
3. Prepare the following information:
   - Error message (full text)
   - Steps to reproduce
   - File and line number (if applicable)
   - Screenshots
   - Browser/OS version

4. Contact support with:
   - Purchase email
   - License type
   - Detailed issue description
   - Debug checklist results

---

## Common Error Codes

| Code | Meaning | Quick Fix |
|------|---------|-----------|
| EADDRINUSE | Port 3000 in use | `npm run dev -- --port 3001` |
| MODULE_NOT_FOUND | Missing import | Check path, run `npm install` |
| ENOENT | File not found | Verify file exists |
| ECONNREFUSED | Server not running | `npm run dev` |
| PARSE_ERROR | Invalid syntax | Check file syntax |

---

## Next Steps

Still stuck?

- Review [Configuration Guide](CONFIGURATION.md)
- Review [Component Guide](COMPONENT_GUIDE.md)
- Check component source code
- Ask in community forum
