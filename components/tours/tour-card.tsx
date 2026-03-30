"use client"

import Image from "next/image"
import Link from "next/link"
import { Clock, Star, Users, Award, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/contexts/language-context"
import { Tour } from "@/lib/tours-data"
import { BookButton } from "@/components/booking/book-button"

export interface TourCardProps {
  tour: Tour
  variant?: "default" | "featured" | "compact"
  showBookButton?: boolean
  className?: string
  style?: React.CSSProperties
}

export function TourCard({
  tour,
  variant = "default",
  showBookButton = true,
  className,
  style,
}: TourCardProps) {
  const { language } = useLanguage()

  if (variant === "compact") {
    return (
      <Link href={`/tours/${tour.id}`} className={className}>
        <Card className="overflow-hidden hover:shadow-lg transition-shadow rounded-xl">
          <div className="relative h-40">
            <Image
              src={tour.image || "/placeholder.svg"}
              alt={tour.title[language]}
              fill
              className="object-cover"
            />
            <div className="absolute top-2 left-2 glass-effect px-2 py-1 rounded-full">
              <div className="flex items-center gap-1 text-white text-xs">
                <Clock className="h-3 w-3" />
                <span>{tour.duration}</span>
              </div>
            </div>
          </div>
          <CardContent className="p-4">
            <h3 className="font-semibold text-gray-800 line-clamp-1 mb-1">
              {tour.title[language]}
            </h3>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 text-sm text-gray-500">
                <Star className="h-3 w-3 text-primary-light fill-current" />
                <span>{tour.rating}</span>
              </div>
              <span className="text-sm text-primary font-medium">View</span>
            </div>
          </CardContent>
        </Card>
      </Link>
    )
  }

  return (
    <Card
      className={`group overflow-hidden premium-shadow rounded-2xl md:rounded-3xl border-0 hover:scale-105 transition-all duration-500 stagger-animation ${
        className || ""
      }`}
      style={style}
    >
      <div className="relative h-64 md:h-80 overflow-hidden">
        <Image
          src={tour.image || "/placeholder.svg"}
          alt={tour.title[language]}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* Premium Badge */}
        <div className="absolute top-4 md:top-6 left-4 md:left-6">
          <Badge className="bg-gradient-to-r from-primary to-primary-dark text-white px-3 md:px-4 py-1 md:py-2 text-xs md:text-sm font-semibold">
            <Star className="h-3 w-3 md:h-4 md:w-4 mr-1" />
            Premium
          </Badge>
        </div>

        {/* Rating */}
        <div className="absolute top-4 md:top-6 right-4 md:right-6 glass-effect px-2 md:px-3 py-1 md:py-2 rounded-full">
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 md:h-4 md:w-4 text-primary-light fill-current" />
            <span className="text-white text-xs md:text-sm font-semibold">
              {tour.rating}
            </span>
          </div>
        </div>

        {/* Duration Badge */}
        <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6 glass-effect px-3 md:px-4 py-1 md:py-2 rounded-full">
          <div className="flex items-center gap-1 md:gap-2 text-white">
            <Clock className="h-3 w-3 md:h-4 md:w-4" />
            <span className="text-xs md:text-sm font-medium">{tour.duration}</span>
          </div>
        </div>
      </div>

      <CardContent className="p-6 md:p-8">
        <div className="flex items-start justify-between mb-3 md:mb-4">
          <div className="flex-1 pr-4">
            <h3 className="text-xl md:text-2xl font-display font-bold text-gray-800 leading-tight line-clamp-2">
              {tour.title[language]}
            </h3>
            <p className="text-sm text-gray-500 mt-1">{tour.subtitle[language]}</p>
          </div>
          <div className="text-right flex-shrink-0">
            <div className="text-sm md:text-lg font-bold text-primary whitespace-nowrap">
              Contact for Price
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-1 md:gap-2 mb-4 md:mb-6">
          <div className="flex items-center gap-1 bg-primary-light/20 px-2 md:px-3 py-1 rounded-full text-xs md:text-sm text-primary-dark">
            <Users className="h-2 w-2 md:h-3 md:w-3" />
            <span className="whitespace-nowrap">Small Groups</span>
          </div>
          <div className="flex items-center gap-1 bg-primary/10 px-2 md:px-3 py-1 rounded-full text-xs md:text-sm text-primary-dark">
            <Award className="h-2 w-2 md:h-3 md:w-3" />
            <span className="truncate max-w-[80px] md:max-w-none">Expert Guides</span>
          </div>
          <div className="flex items-center gap-1 bg-secondary/10 px-2 md:px-3 py-1 rounded-full text-xs md:text-sm text-secondary">
            <Calendar className="h-2 w-2 md:h-3 md:w-3" />
            <span className="whitespace-nowrap">All Year</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 md:gap-3">
          <Link href={`/tours/${tour.id}`} className="flex-1">
            <Button
              variant="outline"
              className="w-full border-2 border-gray-200 hover:border-primary hover:bg-primary/5 transition-all duration-300 bg-transparent text-xs md:text-sm py-2 md:py-2.5"
            >
              View Details
            </Button>
          </Link>
          {showBookButton && (
            <BookButton
              tourName={tour.title[language]}
              tourId={tour.id}
              variant="compact"
              className="flex-1"
            />
          )}
        </div>
      </CardContent>
    </Card>
  )
}
