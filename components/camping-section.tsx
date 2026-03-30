"use client"

import Image from "next/image"
import Link from "next/link"
import { Clock, MapPin, Tent, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/contexts/language-context"
import { campingExperiences } from "@/lib/camping-data"
import { getWhatsAppUrl } from "@/lib/config"

export function CampingSection() {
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

  const handleBookCamping = () => {
    window.open(getWhatsAppUrl(), "_blank")
  }

  const handleCustomCamping = () => {
    window.open(getWhatsAppUrl(), "_blank")
  }

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-12 md:mb-20">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-secondary/20 to-accent/20 px-4 md:px-6 py-2 md:py-3 rounded-full mb-4 md:mb-6">
            <Tent className="h-4 w-4 md:h-5 md:w-5 text-secondary" />
            <span className="text-xs md:text-sm font-semibold text-secondary uppercase tracking-wide">
              {t("campingExperiences")}
            </span>
          </div>
          <h2 className="text-2xl md:text-4xl lg:text-6xl font-display font-bold text-gray-800 mb-4 md:mb-6 px-4">
            {t("campingTitle")}
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
            {t("campingSubtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16">
          {campingExperiences.map((experience, index) => (
            <Card
              key={experience.id}
              className="group overflow-hidden premium-shadow rounded-2xl md:rounded-3xl border-0 hover:scale-105 transition-all duration-500 stagger-animation"
              style={{ animationDelay: `${index * 0.1}s` }}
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
                    {t(experience.difficulty.toLowerCase() as any)}
                  </Badge>
                </div>

                {/* Duration */}
                <div className="absolute bottom-3 md:bottom-4 left-3 md:left-4 glass-effect px-3 md:px-4 py-1 md:py-2 rounded-full">
                  <div className="flex items-center gap-1 md:gap-2 text-white">
                    <Clock className="h-3 w-3 md:h-4 md:w-4" />
                    <span className="text-xs md:text-sm font-medium">{experience.duration}</span>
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
                    <span className="truncate max-w-[80px] md:max-w-none">{experience.departureCities[0]}</span>
                  </div>
                  <div className="flex items-center gap-1 bg-secondary/10 px-2 md:px-3 py-1 rounded-full text-xs md:text-sm text-secondary">
                    <Calendar className="h-2 w-2 md:h-3 md:w-3" />
                    <span className="truncate">{t(experience.season.toLowerCase().replace("-", "") as any)}</span>
                  </div>
                </div>

                {/* Contact for Price */}
                <div className="flex items-center justify-between mb-4 md:mb-6">
                  <div className="text-xs md:text-sm text-gray-500">Price</div>
                  <div className="text-sm md:text-lg font-bold text-secondary">{t("contactForPrice")}</div>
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
                  <Button
                    onClick={handleBookCamping}
                    className="flex-1 bg-gradient-to-r from-secondary to-accent hover:from-secondary/90 hover:to-accent/90 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-xs md:text-sm py-2 md:py-2.5 mobile-button"
                  >
                    <span className="hidden sm:inline">{t("bookCamping")}</span>
                    <span className="sm:hidden">{t("bookNow")}</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Custom Camping */}
        <div className="mb-8 md:mb-12">
          <Card className="premium-card hover:scale-105 transition-all duration-300 max-w-4xl mx-auto">
            <CardContent className="p-6 md:p-8 text-center">
              <div className="p-3 md:p-4 bg-gradient-to-r from-secondary to-accent rounded-full w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 md:mb-6 flex items-center justify-center">
                <Tent className="h-8 w-8 md:h-10 md:w-10 text-white" />
              </div>
              <h3 className="text-xl md:text-3xl font-display font-bold text-gray-800 mb-3 md:mb-4">
                {t("customCamping")}
              </h3>
              <p className="text-sm md:text-lg text-gray-600 mb-4 md:mb-6 leading-relaxed max-w-2xl mx-auto px-4">
                {t("customCampingDesc")}
              </p>
              <Button
                onClick={handleCustomCamping}
                className="bg-gradient-to-r from-secondary to-accent hover:from-secondary/90 hover:to-accent/90 text-white px-6 md:px-8 py-2 md:py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-sm md:text-base"
              >
                {t("requestCustom")}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Link href="/camping">
            <Button
              size="lg"
              className="bg-gradient-to-r from-secondary to-accent hover:from-secondary/90 hover:to-accent/90 text-white px-8 md:px-12 py-3 md:py-4 text-base md:text-lg font-semibold rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <Tent className="h-4 w-4 md:h-5 md:w-5 mr-2" />
              {t("viewAllCamping")}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
