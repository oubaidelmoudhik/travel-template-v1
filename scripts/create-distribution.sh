#!/bin/bash
# Distribution Package Builder for Travel Template
# Creates a clean, marketplace-ready ZIP archive

set -e

PROJECT_NAME="travel-template"
VERSION="1.0.0"
DIST_DIR="dist-package"
OUTPUT_FILE="${PROJECT_NAME}-v${VERSION}.zip"

echo "=========================================="
echo "  Travel Template Distribution Builder"
echo "  Version: $VERSION"
echo "=========================================="
echo ""

# Clean up any existing dist package
echo "[1/6] Cleaning previous build artifacts..."
rm -rf "$DIST_DIR"
rm -f "$OUTPUT_FILE"
echo "      ✓ Removed old artifacts"

# Create distribution directory
echo "[2/6] Creating distribution structure..."
mkdir -p "$DIST_DIR"

# Copy files with exclusions (following .gitignore patterns)
echo "[3/6] Copying project files..."

# Files to include (explicit list for clarity)
rsync -av \
    --exclude='node_modules' \
    --exclude='.git' \
    --exclude='.next' \
    --exclude='out' \
    --exclude='build' \
    --exclude='*.tsbuildinfo' \
    --exclude='next-env.d.ts' \
    --exclude='.DS_Store' \
    --exclude='.env' \
    --exclude='.env.local' \
    --exclude='.env.production' \
    --exclude='.env.staging' \
    --exclude='.env*.local' \
    --exclude='.vercel' \
    --exclude='.idea' \
    --exclude='.vscode' \
    --exclude='*.swp' \
    --exclude='*.swo' \
    --exclude='*.log' \
    --exclude='coverage' \
    --exclude='.turbo' \
    --exclude='dist' \
    --exclude='tmp' \
    --exclude='temp' \
    --exclude='*.tmp' \
    --exclude='*.pem' \
    --exclude='*.key' \
    ./ "$DIST_DIR/"

echo "      ✓ Copied project files"

# Remove any remaining git-related files
echo "[4/6] Sanitizing package..."
find "$DIST_DIR" -name ".git*" -type f -delete 2>/dev/null || true
find "$DIST_DIR" -name ".git*" -type d -delete 2>/dev/null || true

# Create SETUP.md in distribution root
cat > "$DIST_DIR/SETUP.md" << 'SETUP_EOF'
# Travel Template - Setup Guide

## Quick Start

1. **Extract** this archive to your desired location

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment:**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` with your settings:
   - `NEXT_PUBLIC_SITE_NAME` - Your travel company name
   - `NEXT_PUBLIC_SITE_URL` - Your website URL
   - `NEXT_PUBLIC_CONTACT_EMAIL` - Contact email
   - `NEXT_PUBLIC_CONTACT_PHONE` - Contact phone
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` - WhatsApp number (international format, no +)
   - `NEXT_PUBLIC_MAP_LATITUDE` - Default map center latitude
   - `NEXT_PUBLIC_MAP_LONGITUDE` - Default map center longitude
   - `NEXT_PUBLIC_MAP_ZOOM` - Default map zoom level

4. **Start development server:**
   ```bash
   npm run dev
   ```

5. **Build for production:**
   ```bash
   npm run build
   npm run start
   ```

## Customization

### Adding Tours
Edit `lib/tours-data.ts` to add your tours. Each tour needs:
- `id`, `title`, `description`, `shortDescription`
- `duration`, `price`, `maxParticipants`, `location`
- `highlights`, `included`, `notIncluded`, `image`, `gallery`
- `highlights`, `itinerary`, `reviews`

### Adding Camping Options
Edit `lib/camping-data.ts` to add camping options with:
- `id`, `name`, `location`, `description`, `price`
- `features`, `images`, `coordinates`, `rating`

### Multi-language Support
Translations are in `lib/translations.ts`. Add new languages by:
1. Add new translation object
2. Update `getTranslation()` function
3. Update language switcher in components

## Deployment

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## Support
For issues, see docs/TROUBLESHOOTING.md or visit the documentation.
SETUP_EOF

echo "      ✓ Added SETUP.md"

# Count files and calculate size
FILE_COUNT=$(find "$DIST_DIR" -type f | wc -l)
ORIG_SIZE=$(du -sh "$DIST_DIR" | cut -f1)

echo "[5/6] Creating ZIP archive..."
zip -r "$OUTPUT_FILE" "$DIST_DIR" -x "*.DS_Store" "*/.DS_Store" "*/.*"
ZIP_SIZE=$(du -sh "$OUTPUT_FILE" | cut -f1)
echo "      ✓ Created $OUTPUT_FILE"

# Cleanup
echo "[6/6] Final cleanup..."
rm -rf "$DIST_DIR"
echo "      ✓ Removed temporary directory"

echo ""
echo "=========================================="
echo "  Distribution Package Created!"
echo "=========================================="
echo ""
echo "  Output: $OUTPUT_FILE"
echo "  Files:  $FILE_COUNT"
echo "  Size:   $ZIP_SIZE"
echo ""
echo "  Next Steps:"
echo "  1. Test the package in a clean environment"
echo "  2. Create git tag: git tag v$VERSION"
echo "  3. Push to remote: git push origin main --tags"
echo "  4. Create GitHub release"
echo ""
