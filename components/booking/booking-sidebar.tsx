"use client"

import { getWhatsAppUrl } from "@/lib/config"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, Users, Star } from "lucide-react"
import { ContactCard } from "./contact-card"

export interface BookingSidebarProps {
  itemName: string
  itemId: string
  itemType?: "tour" | "camping"
  price?: string
  priceLabel?: string
  duration?: string
  difficulty?: string
  rating?: number
  reviews?: number
  showDatePicker?: boolean
  showGuestSelector?: boolean
  className?: string
}

export function BookingSidebar({
  itemName,
  itemId,
  itemType = "tour",
  price = "Contact for Price",
  priceLabel = "Custom pricing available",
  duration,
  difficulty,
  rating,
  reviews,
  showDatePicker = true,
  showGuestSelector = true,
  className,
}: BookingSidebarProps) {
  const message = `Hello, I'm interested in booking: ${itemName} (${itemId})`
  
  const handleBookNow = () => {
    window.open(getWhatsAppUrl(message), "_blank")
  }

  const handleGetQuote = () => {
    window.open(getWhatsAppUrl(message), "_blank")
  }

  const accentColor = itemType === "camping" ? "secondary" : "primary"
  const gradientClass = itemType === "camping" 
    ? "from-secondary to-accent" 
    : "from-primary to-primary-dark"

  return (
    <Card className={`sticky top-24 ${className || ""}`}>
      <CardContent className="p-6">
        {/* Price Section */}
        <div className="text-center mb-6">
          <div className={`text-2xl font-bold text-${accentColor} mb-2`}>
            {price}
          </div>
          <div className="text-gray-500">{priceLabel}</div>
        </div>

        {/* Quick Info */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {duration && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Clock className={`h-4 w-4 text-${accentColor}`} />
              <span>{duration}</span>
            </div>
          )}
          {rating && (
            <div className="flex items-center gap-1 text-sm text-gray-600">
              <Star className={`h-4 w-4 text-${accentColor} fill-current`} />
              <span>{rating}</span>
              {reviews && <span className="text-gray-400">({reviews})</span>}
            </div>
          )}
          {difficulty && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Users className={`h-4 w-4 text-${accentColor}`} />
              <span>{difficulty}</span>
            </div>
          )}
        </div>

        {/* Booking Form */}
        <div className="space-y-4 mb-6">
          {showDatePicker && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Check-in Date
              </label>
              <input
                type="date"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          )}

          {showGuestSelector && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Guests
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                <option value="1">1 guest</option>
                <option value="2">2 guests</option>
                <option value="3">3 guests</option>
                <option value="4">4 guests</option>
                <option value="5+">5+ guests</option>
              </select>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <Button
          onClick={handleBookNow}
          className={`w-full bg-gradient-to-r ${gradientClass} hover:opacity-90 text-white py-3 text-lg mb-4 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
        >
          Book Now
        </Button>

        <Button
          onClick={handleGetQuote}
          variant="outline"
          className="w-full mb-4 bg-transparent"
        >
          Get Quote
        </Button>

        <div className="text-center text-sm text-gray-500 mb-4">
          Available 24/7
        </div>

        {/* Contact Info */}
        <div className="border-t pt-4">
          <ContactCard variant="compact" />
        </div>
      </CardContent>
    </Card>
  )
}
