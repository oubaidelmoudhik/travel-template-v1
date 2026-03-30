"use client"

import Image from "next/image"
import Link from "next/link"
import { Clock, Star, Crown, Award, Users, Calendar, Mountain } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/contexts/language-context"
import { tours } from "@/lib/tours-data"
import { getWhatsAppUrl } from "@/lib/config"

export function PremiumToursSection() {
  const { t, language } = useLanguage()

  const handleBookTour = () => {
    window.open(getWhatsAppUrl(), "_blank")
  }

  const handleCustomTour = () => {
    window.open(getWhatsAppUrl(), "_blank")
  }

  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary-light/20 to-transparent opacity-50" />
      <div className="absolute bottom-0 left-0 w-1/3 h-full bg-gradient-to-r from-primary-dark/10 to-transparent opacity-50" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-12 md:mb-20">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-light/20 to-primary/10 px-4 md:px-6 py-2 md:py-3 rounded-full mb-4 md:mb-6">
            <Crown className="h-4 w-4 md:h-5 md:w-5 text-primary" />
            <span className="text-xs md:text-sm font-semibold text-primary-dark uppercase tracking-wide">
              {language === "en" ? "Curated Experiences" : "Experiencias Seleccionadas"}
            </span>
          </div>
          <h2 className="text-2xl md:text-4xl lg:text-6xl font-display font-bold text-gray-800 mb-4 md:mb-6 px-4">
            {t("popularTours")}
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
            {t("toursDescription")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mb-12 md:mb-16">
          {tours.map((tour, index) => (
            <Card
              key={tour.id}
              className="group overflow-hidden premium-shadow rounded-2xl md:rounded-3xl border-0 hover:scale-105 transition-all duration-500 stagger-animation"
              style={{ animationDelay: `${index * 0.2}s` }}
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
                    {t("premium")}
                  </Badge>
                </div>

                {/* Rating */}
                <div className="absolute top-4 md:top-6 right-4 md:right-6 glass-effect px-2 md:px-3 py-1 md:py-2 rounded-full">
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 md:h-4 md:w-4 text-primary-light fill-current" />
                    <span className="text-white text-xs md:text-sm font-semibold">{tour.rating}</span>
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
                      {t("contactForPrice")}
                    </div>
                  </div>
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-1 md:gap-2 mb-4 md:mb-6">
                  <div className="flex items-center gap-1 bg-primary-light/20 px-2 md:px-3 py-1 rounded-full text-xs md:text-sm text-primary-dark">
                    <Users className="h-2 w-2 md:h-3 md:w-3" />
                    <span className="whitespace-nowrap">{language === "en" ? "Small Groups" : "Grupos Pequeños"}</span>
                  </div>
                  <div className="flex items-center gap-1 bg-primary/10 px-2 md:px-3 py-1 rounded-full text-xs md:text-sm text-primary-dark">
                    <Award className="h-2 w-2 md:h-3 md:w-3" />
                    <span className="truncate max-w-[80px] md:max-w-none">{t("expertGuides")}</span>
                  </div>
                  <div className="flex items-center gap-1 bg-secondary/10 px-2 md:px-3 py-1 rounded-full text-xs md:text-sm text-secondary">
                    <Calendar className="h-2 w-2 md:h-3 md:w-3" />
                    <span className="whitespace-nowrap">{t("allYear")}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 md:gap-3">
                  <Link href={`/tours/${tour.id}`} className="flex-1">
                    <Button
                      variant="outline"
                      className="w-full border-2 border-gray-200 hover:border-primary hover:bg-primary/5 transition-all duration-300 bg-transparent text-xs md:text-sm py-2 md:py-2.5"
                    >
                      {t("viewDetails")}
                    </Button>
                  </Link>
                  <Button
                    onClick={handleBookTour}
                    className="flex-1 bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-xs md:text-sm py-2 md:py-2.5 whitespace-nowrap"
                  >
                    <span className="hidden sm:inline">{t("bookTour")}</span>
                    <span className="sm:hidden">{t("bookNow")}</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Custom Tours Section */}
        <div className="mb-12 md:mb-16">
          <Card className="premium-card hover:scale-105 transition-all duration-300 max-w-4xl mx-auto">
            <CardContent className="p-6 md:p-8 text-center">
              <div className="p-3 md:p-4 bg-gradient-to-r from-primary to-primary-dark rounded-full w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 md:mb-6 flex items-center justify-center">
                <Mountain className="h-8 w-8 md:h-10 md:w-10 text-white" />
              </div>
              <h3 className="text-xl md:text-3xl font-display font-bold text-gray-800 mb-3 md:mb-4">
                {t("customTours")}
              </h3>
              <p className="text-sm md:text-lg text-gray-600 mb-4 md:mb-6 leading-relaxed max-w-2xl mx-auto px-4">
                {t("customToursDesc")}
              </p>
              <Button
                onClick={handleCustomTour}
                className="bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white px-6 md:px-8 py-2 md:py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-sm md:text-base"
              >
                {t("requestCustom")}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Link href="/tours">
            <Button
              size="lg"
              className="bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-900 hover:to-black text-white px-8 md:px-12 py-3 md:py-4 text-base md:text-lg font-semibold rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <Crown className="h-4 w-4 md:h-5 md:w-5 mr-2" />
              {t("viewAllTours")}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
