"use client"

import { useState } from "react"
import Image from "next/image"
import { Calendar, MapPin, Users, Search, Star, Award, Shield, Crown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/contexts/language-context"

export function PremiumHeroSection() {
  const { t } = useLanguage()
  const [searchData, setSearchData] = useState({
    destination: "",
    checkIn: "",
    checkOut: "",
    guests: "2",
  })

  const handleSearch = () => {
    // eslint-disable-next-line no-console
    console.log("Search data:", searchData)
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with Parallax Effect */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-desert-camp.webp"
          alt="Luxury Desert Experience"
          fill
          className="object-cover scale-110 transition-transform duration-[20s] ease-out"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/20 to-primary/20" />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 floating-animation">
        <div className="glass-effect p-4 rounded-2xl">
          <Star className="h-6 w-6 text-primary-light" />
        </div>
      </div>
      <div className="absolute top-40 right-20 floating-animation" style={{ animationDelay: "2s" }}>
        <div className="glass-effect p-4 rounded-2xl">
          <Award className="h-6 w-6 text-primary-light" />
        </div>
      </div>
      <div className="absolute bottom-40 left-20 floating-animation" style={{ animationDelay: "4s" }}>
        <div className="glass-effect p-4 rounded-2xl">
          <Shield className="h-6 w-6 text-primary-light" />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6 text-center text-white">
        <div className="max-w-6xl mx-auto">
          {/* Premium Badge */}
          <div className="inline-flex items-center gap-2 glass-effect px-6 py-3 rounded-full mb-8 fade-in-up">
            <Star className="h-5 w-5 text-primary-light" />
            <span className="text-sm font-medium text-primary-light/80">Premium Desert Experiences</span>
            <Star className="h-5 w-5 text-primary-light" />
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-8 leading-tight fade-in-up">
            <span className="block text-white mb-2">Discover the</span>
            <span className="block gradient-text">Magic of Travel</span>
          </h1>

          <p className="text-xl md:text-2xl lg:text-3xl mb-16 opacity-90 max-w-4xl mx-auto leading-relaxed font-light fade-in-up">
            {t("heroSubtitle")}
          </p>

          {/* Premium Search Card */}
          <Card className="premium-card max-w-6xl mx-auto mb-12 fade-in-up">
            <CardContent className="p-8 lg:p-12">
              <div className="text-center mb-10">
                <h3 className="text-3xl lg:text-4xl font-display font-bold text-gray-800 mb-4">{t("findYourTour")}</h3>
                <p className="text-gray-600 text-lg">
                  Curated luxury experiences in spectacular landscapes
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-gray-700 flex items-center gap-2 uppercase tracking-wide">
                    <MapPin className="h-4 w-4 text-primary" />
                    {t("destination")}
                  </label>
                  <Input
                    placeholder="City, Desert, Mountains..."
                    value={searchData.destination}
                    onChange={(e) => setSearchData({ ...searchData, destination: e.target.value })}
                    className="h-14 text-gray-800 border-2 border-gray-200 focus:border-primary rounded-xl text-lg"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-semibold text-gray-700 flex items-center gap-2 uppercase tracking-wide">
                    <Calendar className="h-4 w-4 text-primary" />
                    {t("checkIn")}
                  </label>
                  <Input
                    type="date"
                    value={searchData.checkIn}
                    onChange={(e) => setSearchData({ ...searchData, checkIn: e.target.value })}
                    className="h-14 text-gray-800 border-2 border-gray-200 focus:border-primary rounded-xl text-lg"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-semibold text-gray-700 flex items-center gap-2 uppercase tracking-wide">
                    <Calendar className="h-4 w-4 text-primary" />
                    {t("checkOut")}
                  </label>
                  <Input
                    type="date"
                    value={searchData.checkOut}
                    onChange={(e) => setSearchData({ ...searchData, checkOut: e.target.value })}
                    className="h-14 text-gray-800 border-2 border-gray-200 focus:border-primary rounded-xl text-lg"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-semibold text-gray-700 flex items-center gap-2 uppercase tracking-wide">
                    <Users className="h-4 w-4 text-primary" />
                    {t("guests")}
                  </label>
                  <select
                    value={searchData.guests}
                    onChange={(e) => setSearchData({ ...searchData, guests: e.target.value })}
                    className="w-full h-14 px-4 border-2 border-gray-200 focus:border-primary rounded-xl text-gray-800 text-lg focus:outline-none"
                  >
                    <option value="1">1 {t("guests")}</option>
                    <option value="2">2 {t("guests")}</option>
                    <option value="3">3 {t("guests")}</option>
                    <option value="4">4 {t("guests")}</option>
                    <option value="5+">5+ {t("guests")}</option>
                  </select>
                </div>
              </div>

              <Button
                onClick={handleSearch}
                className="w-full lg:w-auto bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white px-12 py-6 text-xl font-semibold rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105"
              >
                <Search className="h-6 w-6 mr-3" />
                {t("searchTours")}
              </Button>
            </CardContent>
          </Card>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 text-white/80 fade-in-up">
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 text-primary-light" />
              <span className="font-medium">5-Star Rated</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary-light" />
              <span className="font-medium">Fully Insured</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-primary-light" />
              <span className="font-medium">Award Winning</span>
            </div>
          </div>
        </div>
      </div>

      {/* Premium Floating CTA */}
      <div className="fixed bottom-6 right-6 z-50 lg:hidden">
        <Button className="bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white px-8 py-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
          <Crown className="h-5 w-5 mr-2" />
          {t("bookNow")}
        </Button>
      </div>
    </section>
  )
}
