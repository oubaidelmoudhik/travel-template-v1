"use client"

import { getWhatsAppUrl } from "@/lib/config"
import { Button } from "@/components/ui/button"

export interface BookButtonProps {
  tourName: string
  tourId: string
  variant?: "default" | "featured" | "compact"
  className?: string
}

export function BookButton({
  tourName,
  tourId,
  variant = "default",
  className,
}: BookButtonProps) {
  const message = `Hello, I'm interested in booking: ${tourName} (${tourId})`

  const handleBook = () => {
    window.open(getWhatsAppUrl(message), "_blank")
  }

  const baseClasses = "transition-all duration-300 transform hover:scale-105 font-semibold shadow-lg hover:shadow-xl"

  const variantClasses = {
    default: "bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white px-6 py-2.5 rounded-full",
    featured: "bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white px-8 py-3 rounded-full text-lg",
    compact: "bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white px-4 py-2 rounded-lg text-sm",
  }

  return (
    <Button
      onClick={handleBook}
      className={`${baseClasses} ${variantClasses[variant]} ${className || ""}`}
    >
      Book Now
    </Button>
  )
}
