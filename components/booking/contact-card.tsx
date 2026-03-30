"use client"

import { siteConfig, getPhoneLink, getFormattedPhone, getFormattedWhatsApp, getWhatsAppUrl } from "@/lib/config"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react"

export interface ContactCardProps {
  variant?: "default" | "compact"
  showPhone?: boolean
  showEmail?: boolean
  showWhatsApp?: boolean
  showLocation?: boolean
  className?: string
}

export function ContactCard({
  variant = "default",
  showPhone = true,
  showEmail = true,
  showWhatsApp = true,
  showLocation = false,
  className,
}: ContactCardProps) {
  if (variant === "compact") {
    return (
      <div className={`space-y-2 text-sm ${className || ""}`}>
        {showPhone && (
          <a
            href={getPhoneLink()}
            className="flex items-center gap-2 text-primary hover:text-primary-dark transition-colors"
          >
            <Phone className="h-4 w-4" />
            <span>{getFormattedPhone()}</span>
          </a>
        )}
        {showEmail && (
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="flex items-center gap-2 text-primary hover:text-primary-dark transition-colors"
          >
            <Mail className="h-4 w-4" />
            <span>{siteConfig.contact.email}</span>
          </a>
        )}
        {showWhatsApp && (
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-primary hover:text-primary-dark transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
        )}
      </div>
    )
  }

  return (
    <Card className={className}>
      <CardContent className="p-6 space-y-4">
        {showPhone && (
          <div className="flex items-center gap-4 group">
            <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
              <Phone className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-800">Phone</h4>
              <a
                href={getPhoneLink()}
                className="text-primary hover:text-primary-dark transition-colors"
              >
                {getFormattedPhone()}
              </a>
            </div>
          </div>
        )}

        {showEmail && (
          <div className="flex items-center gap-4 group">
            <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
              <Mail className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-800">Email</h4>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="text-primary hover:text-primary-dark transition-colors"
              >
                {siteConfig.contact.email}
              </a>
            </div>
          </div>
        )}

        {showWhatsApp && (
          <div className="flex items-center gap-4 group">
            <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
              <MessageCircle className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-800">WhatsApp</h4>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary-dark transition-colors"
              >
                {getFormattedWhatsApp()}
              </a>
            </div>
          </div>
        )}

        {showLocation && (
          <div className="flex items-center gap-4 group">
            <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
              <MapPin className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-800">Location</h4>
              <p className="text-gray-600">Contact for details</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
