"use client"

import Image from "next/image"
import Link from "next/link"
import { Clock, MapPin, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/contexts/language-context"
import { CampingExperience } from "@/lib/camping-data"
import { BookButton } from "@/components/booking/book-button"

export interface CampingCardProps {
  experience: CampingExperience
  variant?: "default" | "featured" | "compact"
  showBookButton?: boolean
  className?: string
  style?: React.CSSProperties
}

export function CampingCard({
  experience,
  variant = "default",
  showBookButton = true,
  className,
  style,
}: CampingCardProps) {
  const { t, language } = useLanguage()

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-100 text-green-800"
      case "Moderate":
        return "bg-yellow-100 text-yellow-800"
      case "Challenging":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  if (variant === "compact") {
    return (
      <Link href={`/camping/${experience.id}`} className={className}>
        <Card className="overflow-hidden hover:shadow-lg transition-shadow rounded-xl">
          <div className="relative h-40">
            <Image
              src={experience.image || "/placeholder.svg"}
              alt={experience.title[language]}
              fill
              className="object-cover"
            />
            <div className="absolute top-2 left-2">
              <Badge
                className={`${getDifficultyColor(experience.difficulty)} px-2 py-1 text-xs font-semibold`}
              >
                {experience.difficulty}
              </Badge>
            </div>
          </div>
          <CardContent className="p-4">
            <h3 className="font-semibold text-gray-800 line-clamp-1 mb-1">
              {experience.title[language]}
            </h3>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <MapPin className="h-3 w-3" />
              <span className="truncate">{experience.location}</span>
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
      <div className="relative h-48 md:h-64 overflow-hidden">
        <Image
          src={experience.image || "/placeholder.svg"}
          alt={experience.title[language]}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* Difficulty Badge */}
        <div className="absolute top-3 md:top-4 left-3 md:left-4">
          <Badge
            className={`${getDifficultyColor(experience.difficulty)} px-2 md:px-3 py-1 text-xs md:text-sm font-semibold`}
          >
            {experience.difficulty}
          </Badge>
        </div>

        {/* Duration */}
        <div className="absolute bottom-3 md:bottom-4 left-3 md:left-4 glass-effect px-3 md:px-4 py-1 md:py-2 rounded-full">
          <div className="flex items-center gap-1 md:gap-2 text-white">
            <Clock className="h-3 w-3 md:h-4 md:w-4" />
            <span className="text-xs md:text-sm font-medium">
              {experience.duration}
            </span>
          </div>
        </div>
      </div>

      <CardContent className="p-4 md:p-6">
        <h3 className="text-lg md:text-xl font-display font-bold text-gray-800 mb-2 md:mb-3 leading-tight line-clamp-2 mobile-text-safe">
          {experience.title[language]}
        </h3>
        <p className="text-sm text-gray-500 mb-2">{experience.location}</p>

        {/* Features */}
        <div className="flex flex-wrap gap-1 md:gap-2 mb-3 md:mb-4">
          <div className="flex items-center gap-1 bg-accent/10 px-2 md:px-3 py-1 rounded-full text-xs md:text-sm text-accent">
            <MapPin className="h-2 w-2 md:h-3 md:w-3" />
            <span className="truncate max-w-[80px] md:max-w-none">
              {experience.departureCities[0]}
            </span>
          </div>
          <div className="flex items-center gap-1 bg-secondary/10 px-2 md:px-3 py-1 rounded-full text-xs md:text-sm text-secondary">
            <Calendar className="h-2 w-2 md:h-3 md:w-3" />
            <span className="truncate">
              {experience.season.replace("-", " ")}
            </span>
          </div>
        </div>

        {/* Contact for Price */}
        <div className="flex items-center justify-between mb-4 md:mb-6">
          <div className="text-xs md:text-sm text-gray-500">Price</div>
          <div className="text-sm md:text-lg font-bold text-secondary">
            {t("contactForPrice")}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 md:gap-3">
          <Link href={`/camping/${experience.id}`} className="flex-1">
            <Button
              variant="outline"
              className="w-full border-2 border-gray-200 hover:border-secondary hover:bg-secondary/5 transition-all duration-300 bg-transparent text-xs md:text-sm py-2 md:py-2.5 mobile-button"
            >
              {t("viewDetails")}
            </Button>
          </Link>
          {showBookButton && (
            <BookButton
              tourName={experience.title[language]}
              tourId={experience.id}
              variant="compact"
              className="flex-1"
            />
          )}
        </div>
      </CardContent>
    </Card>
  )
}
