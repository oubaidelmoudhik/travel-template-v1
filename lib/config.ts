/**
 * Site Configuration
 * Central source of truth for all brand, contact, and metadata values.
 * Use environment variables for values that should be configurable per deployment.
 */

const env = {
  siteName: process.env.NEXT_PUBLIC_SITE_NAME,
  siteTagline: process.env.NEXT_PUBLIC_SITE_TAGLINE,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL,
  siteDescription: process.env.NEXT_PUBLIC_SITE_DESCRIPTION,
  siteAuthor: process.env.NEXT_PUBLIC_SITE_AUTHOR,
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL,
  contactPhone: process.env.NEXT_PUBLIC_CONTACT_PHONE,
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
  whatsappCountryCode: process.env.NEXT_PUBLIC_WHATSAPP_COUNTRY_CODE,
  socialInstagram: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM,
  socialFacebook: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK,
  socialTripadvisor: process.env.NEXT_PUBLIC_SOCIAL_TRIPADVISOR,
  builderName: process.env.NEXT_PUBLIC_BUILDER_NAME,
  builderUrl: process.env.NEXT_PUBLIC_BUILDER_URL,
  builderCredit: process.env.NEXT_PUBLIC_BUILDER_CREDIT,
};

export const siteConfig = {
  name: env.siteName || "Travel Template",
  tagline: env.siteTagline || "Luxury Travel Experiences",
  url: env.siteUrl || "https://localhost:3000",
  description:
    env.siteDescription ||
    "Premium travel booking template for tours and camping experiences.",
  author: env.siteAuthor || "Template Author",
  contact: {
    email: env.contactEmail || "contact@example.com",
    phone: env.contactPhone || "1234567890",
    whatsapp: env.whatsappNumber || "1234567890",
    countryCode: env.whatsappCountryCode || "1",
  },
  social: {
    instagram: env.socialInstagram || "#",
    facebook: env.socialFacebook || "#",
    tripadvisor: env.socialTripadvisor || "#",
  },
  builder: {
    name: env.builderName || "Template Builder",
    url: env.builderUrl || "#",
    credit: env.builderCredit || "Designed by",
  },
  links: {
    privacy: "/privacy",
    terms: "/terms",
  },
} as const;

export type SiteConfig = typeof siteConfig;

/**
 * Generates a WhatsApp URL with the configured number and optional message.
 */
export function getWhatsAppUrl(message?: string): string {
  const fullNumber = `${siteConfig.contact.countryCode}${siteConfig.contact.whatsapp}`;
  const baseUrl = `https://wa.me/${fullNumber}`;
  if (message) {
    return `${baseUrl}?text=${encodeURIComponent(message)}`;
  }
  return baseUrl;
}

/**
 * Formats phone number for tel: links
 */
export function getPhoneLink(): string {
  return `tel:${siteConfig.contact.phone}`;
}

/**
 * Formats phone number for display (with formatting)
 */
export function getFormattedPhone(): string {
  const phone = siteConfig.contact.phone;
  if (phone.length === 10) {
    return `${phone.slice(0, 3)} ${phone.slice(3, 6)} ${phone.slice(6)}`;
  }
  return phone;
}

/**
 * Formats WhatsApp number for display
 */
export function getFormattedWhatsApp(): string {
  const code = siteConfig.contact.countryCode;
  const phone = siteConfig.contact.whatsapp;
  if (phone.length === 9 || phone.length === 10) {
    const formattedPhone =
      phone.length === 9
        ? `${phone.slice(0, 3)} ${phone.slice(3, 6)} ${phone.slice(6)}`
        : `${phone.slice(0, 3)} ${phone.slice(3, 6)} ${phone.slice(6)}`;
    return `+${code} ${formattedPhone}`;
  }
  return `+${code} ${phone}`;
}
