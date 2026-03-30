/**
 * Theme Configuration
 * 
 * This file contains all visual customization options for the travel template.
 * Edit these values to change the entire look and feel of the site.
 * 
 * @example
 * // To change the primary color, update themeConfig.colors.primary
 */

export interface ColorConfig {
  primary: string;
  primaryDark: string;
  primaryLight: string;
  secondary: string;
  accent: string;
  background: string;
  foreground: string;
  muted: string;
  mutedForeground: string;
  border: string;
  card: string;
  cardForeground: string;
}

export interface FontConfig {
  primary: string;
  display: string;
}

export interface GradientConfig {
  primary: string;
  secondary: string;
}

export interface BorderRadiusConfig {
  default: string;
  lg: string;
  xl: string;
}

export interface ThemeConfig {
  colors: ColorConfig;
  fonts: FontConfig;
  gradients: GradientConfig;
  borderRadius: BorderRadiusConfig;
}

/**
 * Theme Configuration
 * 
 * Current Theme: Desert/Warm (Amber/Orange gradient)
 * 
 * Color Palette:
 * - Primary: Amber (#d97706) - Main brand color
 * - Primary Dark: Darker Amber (#b45309) - Hover states
 * - Primary Light: Light Amber (#fcd34d) - Accents
 * - Secondary: Emerald (#059669) - Camping/success elements
 * - Accent: Blue (#2563eb) - Forms/links
 */
export const themeConfig = {
  colors: {
    primary: "#d97706",        // amber-600 (main brand color)
    primaryDark: "#b45309",    // amber-700 (hover states)
    primaryLight: "#fcd34d",   // amber-300 (accents)
    secondary: "#059669",      // emerald-600 (camping/success)
    accent: "#2563eb",         // blue-600 (forms/links)
    background: "#ffffff",
    foreground: "#09090b",
    muted: "#f4f4f5",
    mutedForeground: "#71717a",
    border: "#e4e4e7",
    card: "#ffffff",
    cardForeground: "#09090b",
  },
  fonts: {
    primary: "var(--font-inter)",      // Body text
    display: "var(--font-playfair)",    // Headings
  },
  gradients: {
    primary: "linear-gradient(135deg, #d97706 0%, #ea580c 100%)",
    secondary: "linear-gradient(135deg, #059669 0%, #0d9488 100%)",
  },
  borderRadius: {
    default: "0.5rem",
    lg: "0.75rem",
    xl: "1rem",
  },
} as const satisfies ThemeConfig;

// Dark mode colors
export const darkThemeConfig = {
  colors: {
    primary: "#f59e0b",        // amber-500 (lighter for dark mode)
    primaryDark: "#d97706",    // amber-600
    primaryLight: "#fde68a",   // amber-200
    secondary: "#10b981",      // emerald-500
    accent: "#3b82f6",         // blue-500
    background: "#09090b",
    foreground: "#fafafa",
    muted: "#27272a",
    mutedForeground: "#a1a1aa",
    border: "#27272a",
    card: "#09090b",
    cardForeground: "#fafafa",
  },
} as const;

/**
 * Pre-built color schemes for quick customization
 */
export const colorSchemes = {
  /** Ocean Blue - Professional and trustworthy */
  oceanBlue: {
    primary: "#2563eb",
    primaryDark: "#1d4ed8",
    primaryLight: "#93c5fd",
    secondary: "#0891b2",
    accent: "#6366f1",
  },

  /** Forest Green - Natural and eco-friendly */
  forestGreen: {
    primary: "#16a34a",
    primaryDark: "#15803d",
    primaryLight: "#86efac",
    secondary: "#ca8a04",
    accent: "#0d9488",
  },

  /** Sunset Orange - Warm and energetic */
  sunsetOrange: {
    primary: "#ea580c",
    primaryDark: "#c2410c",
    primaryLight: "#fdba74",
    secondary: "#dc2626",
    accent: "#f59e0b",
  },

  /** Royal Purple - Elegant and luxurious */
  royalPurple: {
    primary: "#7c3aed",
    primaryDark: "#6d28d9",
    primaryLight: "#c4b5fd",
    secondary: "#db2777",
    accent: "#8b5cf6",
  },

  /** Rose Pink - Modern and playful */
  rosePink: {
    primary: "#e11d48",
    primaryDark: "#be123c",
    primaryLight: "#fda4af",
    secondary: "#f472b6",
    accent: "#ec4899",
  },
} as const;

export type ColorSchemeName = keyof typeof colorSchemes;
