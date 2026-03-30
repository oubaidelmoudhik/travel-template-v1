/**
 * Booking Configuration
 * Configure how bookings are handled - WhatsApp, Email, or Webhook
 */

import { siteConfig } from "./config"

export type BookingMethod = "whatsapp" | "email" | "webhook"

export const bookingConfig = {
  method: "whatsapp" as BookingMethod,
  
  whatsapp: {
    enabled: true,
    number: siteConfig.contact.whatsapp,
    countryCode: siteConfig.contact.countryCode,
    getUrl: (message?: string) => {
      const fullNumber = `${siteConfig.contact.countryCode}${siteConfig.contact.whatsapp}`
      const baseUrl = `https://wa.me/${fullNumber}`
      if (message) {
        return `${baseUrl}?text=${encodeURIComponent(message)}`
      }
      return baseUrl
    },
  },
  
  email: {
    enabled: false,
    endpoint: "/api/contact",
    recipient: siteConfig.contact.email,
    subjectPrefix: `${siteConfig.name} Booking Inquiry`,
  },
  
  webhook: {
    enabled: false,
    url: process.env.NEXT_PUBLIC_BOOKING_WEBHOOK_URL || "",
    method: "POST" as const,
  },
} as const

export type BookingConfig = typeof bookingConfig

/**
 * Get the booking URL or action based on current configuration
 */
export function getBookingAction(itemName: string, itemId: string) {
  const message = `Hello, I'm interested in booking: ${itemName} (${itemId})`
  
  switch (bookingConfig.method) {
    case "whatsapp":
      return {
        type: "url" as const,
        action: bookingConfig.whatsapp.getUrl(message),
      }
    case "email":
      return {
        type: "email" as const,
        action: `mailto:${bookingConfig.email.recipient}?subject=${encodeURIComponent(bookingConfig.email.subjectPrefix)}&body=${encodeURIComponent(message)}`,
      }
    case "webhook":
      return {
        type: "webhook" as const,
        action: bookingConfig.webhook.url,
        payload: {
          itemName,
          itemId,
          message,
          timestamp: new Date().toISOString(),
        },
      }
    default:
      return {
        type: "url" as const,
        action: bookingConfig.whatsapp.getUrl(message),
      }
  }
}

/**
 * Generate WhatsApp message for booking
 */
export function generateBookingMessage(
  itemName: string,
  itemId: string,
  details?: {
    date?: string
    guests?: number
    name?: string
    email?: string
    phone?: string
    message?: string
  }
) {
  let message = `🌟 *New Booking Inquiry* 🌟\n\n`
  message += `📍 *Item:* ${itemName}\n`
  message += `🔖 *ID:* ${itemId}\n\n`
  
  if (details) {
    if (details.name) message += `👤 *Name:* ${details.name}\n`
    if (details.email) message += `📧 *Email:* ${details.email}\n`
    if (details.phone) message += `📱 *Phone:* ${details.phone}\n`
    if (details.date) message += `📅 *Preferred Date:* ${details.date}\n`
    if (details.guests) message += `👥 *Guests:* ${details.guests}\n`
    if (details.message) message += `\n💬 *Additional Info:*\n${details.message}\n`
  }
  
  message += `\n---\nSent from ${siteConfig.name} website`
  
  return message
}
