# Release Guide

This guide covers versioning, releasing, and distributing the Travel Template.

---

## Table of Contents

1. [Versioning Strategy](#versioning-strategy)
2. [Git Workflow](#git-workflow)
3. [Release Process](#release-process)
4. [Distribution](#distribution)
5. [Update Notifications](#update-notifications)

---

## Versioning Strategy

### Semantic Versioning

We use [Semantic Versioning](https://semver.org/) (SemVer):

```
MAJOR.MINOR.PATCH
1.0.0
│ │ │
│ │ └── PATCH - Bug fixes, small improvements
│ └── MINOR - New features (backward compatible)
└── MAJOR - Breaking changes (require updates)
```

### When to Increment

| Version Type | Increment When |
|-------------|----------------|
| **PATCH** | Bug fixes, documentation updates, small fixes |
| **MINOR** | New components, new features, backward-compatible changes |
| **MAJOR** | Next.js upgrades, breaking API changes, major rewrites |

### Examples

| Change | Version Bump |
|--------|-------------|
| Fix WhatsApp URL encoding | 1.0.0 → 1.0.1 |
| Add new booking component | 1.0.1 → 1.1.0 |
| Upgrade to Next.js 16 | 1.x.x → 2.0.0 |

---

## Git Workflow

### Branch Naming

| Branch | Purpose | Example |
|--------|---------|---------|
| `main` | Production-ready code | - |
| `develop` | Integration branch | - |
| `feature/*` | New features | `feature/dark-mode` |
| `bugfix/*` | Bug fixes | `bugfix/whatsapp-url` |
| `hotfix/*` | Urgent production fixes | `hotfix/critical-error` |
| `release/*` | Release preparation | `release/1.0.0` |

### Workflow

```
feature/dark-mode ──┐
                    ├──► develop ──► main ──► release/1.1.0
feature/new-tours ──┘
```

### Commit Messages

Use [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

**Types:**

| Type | Description |
|------|-------------|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `style` | Formatting, no code change |
| `refactor` | Code change, no feature/fix |
| `perf` | Performance improvement |
| `test` | Adding tests |
| `chore` | Maintenance, dependencies |

**Examples:**

```bash
feat(booking): add WhatsApp message templates
fix(tours): resolve image loading issue
docs(readme): update installation steps
chore(deps): update Next.js to 15.3
```

---

## Release Process

### Pre-Release Checklist

- [ ] All tests pass
- [ ] No TypeScript errors
- [ ] No ESLint errors
- [ ] Build completes successfully
- [ ] Documentation updated
- [ ] CHANGELOG.md updated
- [ ] Version number updated in package.json

### Release Steps

#### 1. Create Release Branch

```bash
git checkout develop
git pull origin develop
git checkout -b release/1.1.0
```

#### 2. Update Version

```bash
# Edit package.json
# Change version from 1.1.0 to 1.1.0 (no change for patch)

# Or use npm
npm version patch  # 1.0.0 → 1.0.1
npm version minor  # 1.0.0 → 1.1.0
npm version major  # 1.0.0 → 2.0.0
```

#### 3. Update Changelog

```bash
# Add new section to CHANGELOG.md
## [1.1.0] - 2025-02-15

### Added
- New dark mode feature
- Improved image loading

### Fixed
- WhatsApp URL encoding issue

### Changed
- Updated dependencies
```

#### 4. Commit Changes

```bash
git add .
git commit -m "chore: prepare release 1.1.0"
```

#### 5. Merge to Main

```bash
git checkout main
git merge release/1.1.0 --no-ff
git tag -a v1.1.0 -m "Release 1.1.0"
git push origin main
git push origin v1.1.0
```

#### 6. Merge Back to Develop

```bash
git checkout develop
git merge release/1.1.0 --no-ff
git push origin develop
```

#### 7. Clean Up

```bash
git branch -d release/1.1.0
```

### Git Tag Format

```
v1.0.0          # Initial release
v1.0.1          # Patch
v1.1.0          # Minor feature
v2.0.0          # Major release
```

---

## Distribution

### GitHub Releases

1. Go to repository on GitHub
2. Click "Releases"
3. Click "Draft a new release"
4. Select tag (created in step 5)
5. Add release title and notes
6. Attach built files (optional)
7. Click "Publish release"

### Release Notes Template

```markdown
## What's New in v1.1.0

### New Features
- Feature description
- Feature description

### Improvements
- Improvement description
- Improvement description

### Bug Fixes
- Fixed issue with...
- Fixed issue with...

### Breaking Changes
- If any, explain migration

### Upgrade Guide
Step-by-step upgrade instructions
```

---

## Update Notifications

### How Buyers Receive Updates

| Platform | Method |
|----------|--------|
| GitHub | Watch releases or fork |
| ThemeForest | Email notification |
| Gumroad | Email notification |
| Direct | Email delivery |

### Update Announcement Template

```
Subject: [Template Name] v1.1.0 Released

Hi,

Template v1.1.0 is now available!

📦 What's New:
- Feature 1
- Feature 2

🐛 Bug Fixes:
- Fixed...

⚠️ Breaking Changes:
- None

📖 Documentation:
- Updated guide

🔗 Download:
[Link to latest version]

Happy customizing!
```

---

## Migration Guides

For breaking changes, create migration guides:

```markdown
# Migration Guide: v1.x to v2.x

## Breaking Changes

### Component API Changes
The `TourCard` component now requires a `variant` prop.

**Before:**
```tsx
<TourCard tour={tour} />
```

**After:**
```tsx
<TourCard tour={tour} variant="default" />
```

### Data Structure Changes

The `Tour` interface now includes a new `highlights` field.

**Action Required:**
Add `highlights` array to all tour objects in `lib/tours-data.ts`.

## Step-by-Step Migration

1. Update dependencies: `npm install`
2. Add missing fields to data files
3. Update component props
4. Test all functionality
5. Deploy

## Timeline

- v2.0.0 release: February 15, 2025
- v1.x support ends: May 15, 2025
```

---

## Version Support Policy

| Version | Status | Support Ends |
|---------|--------|--------------|
| 2.x | Current | TBD |
| 1.x | Security fixes only | December 2025 |
| < 1.0 | Unsupported | - |

---

## Resources

- [Semantic Versioning](https://semver.org/)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [GitHub Releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases)

---

*Last updated: February 2025*
