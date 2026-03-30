"use client"

import { useState } from "react"
import Image from "next/image"
import { Calendar, MapPin, Users, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/contexts/language-context"

export function HeroSection() {
  const { t } = useLanguage()
  const [searchData, setSearchData] = useState({
    destination: "",
    checkIn: "",
    checkOut: "",
    guests: "2",
  })

  const handleSearch = () => {
    // Handle search logic here - in production, this would send to your backend/API
    // eslint-disable-next-line no-console
    console.log("Search data:", searchData)
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-desert-camp.webp"
          alt="Desert camp adventure"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">{t("heroTitle")}</h1>
          <p className="text-xl md:text-2xl mb-12 opacity-90 max-w-3xl mx-auto">{t("heroSubtitle")}</p>

          {/* Search Card */}
          <Card className="bg-white/95 backdrop-blur-sm max-w-4xl mx-auto">
            <CardContent className="p-6">
              <h3 className="text-2xl font-semibold text-gray-800 mb-6">{t("findYourTour")}</h3>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    {t("destination")}
                  </label>
                  <Input
                    placeholder="City, Desert, Mountains..."
                    value={searchData.destination}
                    onChange={(e) => setSearchData({ ...searchData, destination: e.target.value })}
                    className="text-gray-800"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {t("checkIn")}
                  </label>
                  <Input
                    type="date"
                    value={searchData.checkIn}
                    onChange={(e) => setSearchData({ ...searchData, checkIn: e.target.value })}
                    className="text-gray-800"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {t("checkOut")}
                  </label>
                  <Input
                    type="date"
                    value={searchData.checkOut}
                    onChange={(e) => setSearchData({ ...searchData, checkOut: e.target.value })}
                    className="text-gray-800"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    {t("guests")}
                  </label>
                  <select
                    value={searchData.guests}
                    onChange={(e) => setSearchData({ ...searchData, guests: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-gray-800"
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
                className="w-full md:w-auto bg-primary hover:bg-primary-dark text-white px-8 py-3 text-lg"
              >
                <Search className="h-5 w-5 mr-2" />
                {t("searchTours")}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Sticky Book Now Button for Mobile */}
      <div className="fixed bottom-4 right-4 z-50 md:hidden">
        <Button className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-full shadow-lg">
          {t("bookNow")}
        </Button>
      </div>
    </section>
  )
}
