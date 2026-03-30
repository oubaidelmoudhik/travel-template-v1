"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Star, Users, Crown, Award, Shield, Clock, MapPin, Tent, Mountain } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/contexts/language-context"
import Link from "next/link"
import { getWhatsAppUrl } from "@/lib/config"

const heroImages = [
  {
    src: "/images/hero-main.webp",
    alt: "Luxury Desert Camp at Night",
  },
  {
    src: "/images/slider-1.webp",
    alt: "Desert Sandboarding Adventure",
  },
  {
    src: "/images/slider-2.jpeg",
    alt: "Peaceful Desert Meditation",
  },
  {
    src: "/images/slider-3.jpeg",
    alt: "Camel Caravan in Golden Dunes",
  },
]

export function HeroSlider() {
  const { t } = useLanguage()
  const [currentImage, setCurrentImage] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image Slider */}
      <div className="absolute inset-0 z-0">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentImage ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={image.src || "/placeholder.svg"}
              alt={image.alt}
              fill
              className="object-cover scale-105"
              priority={index === 0}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <div className="lg:col-span-7 text-white">
            {/* Rating Badge */}
            <div className="flex items-center gap-4 mb-8 fade-in-up">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-primary-light fill-current" />
                ))}
              </div>
              <span className="text-lg font-semibold">4.9/5</span>
              <div className="flex items-center gap-2 text-primary-light/80">
                <Users className="h-4 w-4" />
                <span>1000+ {t("happyTravelers")}</span>
              </div>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6 leading-tight fade-in-up">
              <span className="block mb-2">{t("heroTitle").split(" ").slice(0, 2).join(" ")}</span>
              <span className="block gradient-text">{t("heroTitle").split(" ").slice(2).join(" ")}</span>
            </h1>

            {/* Subtitle */}
            <h2 className="text-2xl md:text-3xl text-primary-light/80 font-semibold mb-6 fade-in-up">{t("heroSubtitle")}</h2>

            {/* Description */}
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl leading-relaxed fade-in-up">
              {t("heroDescription")}
            </p>

            {/* Feature Tags */}
            <div className="flex flex-wrap gap-4 mb-10 fade-in-up">
              <div className="glass-effect px-4 py-2 rounded-full flex items-center gap-2">
                <Tent className="h-4 w-4 text-primary-light" />
                <span className="text-sm font-medium">{t("desertCampsTag")}</span>
              </div>
              <div className="glass-effect px-4 py-2 rounded-full flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary-light" />
                <span className="text-sm font-medium">{t("support247Tag")}</span>
              </div>
              <div className="glass-effect px-4 py-2 rounded-full flex items-center gap-2">
                <Award className="h-4 w-4 text-primary-light" />
                <span className="text-sm font-medium">{t("authenticExperiencesTag")}</span>
              </div>
              <div className="glass-effect px-4 py-2 rounded-full flex items-center gap-2">
                <Mountain className="h-4 w-4 text-primary-light" />
                <span className="text-sm font-medium">{t("campingAdventuresTag")}</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8 fade-in-up">
              <Button
                onClick={() => window.open(getWhatsAppUrl(), "_blank")}
                className="bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white px-8 py-4 text-lg font-semibold rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105"
              >
                {t("bookYourExperience")}
              </Button>
              <Link href="/camping">
                <Button
                  variant="outline"
                  className="border-2 border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg font-semibold rounded-full backdrop-blur-sm bg-transparent"
                >
                  {t("viewOurCamps")}
                </Button>
              </Link>
            </div>

            {/* Contact Info */}
            <div className="flex flex-col sm:flex-row gap-6 text-primary-light/80 fade-in-up">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span className="text-sm">{t("available247")}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm">{t("whatsappContact")}</span>
              </div>
            </div>
          </div>

          {/* Right Content - Feature Cards */}
          <div className="lg:col-span-5 space-y-6">
            {/* Desert Luxury Card */}
            <Card className="premium-card hover:scale-105 transition-all duration-300 stagger-animation">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-r from-primary to-primary-dark rounded-xl">
                    <Crown className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold text-gray-800 mb-2">{t("desertLuxury")}</h3>
                    <h4 className="text-primary font-semibold mb-2">{t("premiumCamps")}</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{t("desertLuxuryDesc")}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tours Info Card */}
            <Card
              className="premium-card hover:scale-105 transition-all duration-300 stagger-animation"
              style={{ animationDelay: "0.2s" }}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-r from-primary to-secondary rounded-xl">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold text-gray-800 mb-2">{t("toursInfo")}</h3>
                    <h4 className="text-primary-dark font-semibold mb-2">{t("expertGuides")}</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{t("toursInfoDesc")}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-effect p-4 rounded-xl text-center text-white">
                <Shield className="h-8 w-8 text-primary-light mx-auto mb-2" />
                <div className="text-2xl font-bold">100%</div>
                <div className="text-sm opacity-80">{t("secureBooking")}</div>
              </div>
              <div className="glass-effect p-4 rounded-xl text-center text-white">
                <Award className="h-8 w-8 text-primary-light mx-auto mb-2" />
                <div className="text-2xl font-bold">500+</div>
                <div className="text-sm opacity-80">{t("happyClients")}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Slider Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentImage ? "bg-primary-light scale-125" : "bg-white/50 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
