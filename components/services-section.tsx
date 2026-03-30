"use client"

import Image from "next/image"
import { Hotel, Tent } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/contexts/language-context"

export function ServicesSection() {
  const { t } = useLanguage()

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">{t("ourServices")}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative h-48">
              <Image src="/images/tinghir-oasis.jpeg" alt="Luxury Hotels" fill className="object-cover" />
            </div>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <Hotel className="h-6 w-6 text-primary" />
                <h3 className="text-xl font-semibold text-gray-800">{t("luxuryHotels")}</h3>
              </div>
              <p className="text-gray-600">{t("luxuryHotelsDesc")}</p>
            </CardContent>
          </Card>

          <Card className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative h-48">
              <Image src="/images/luxury-desert-camp.webp" alt="Desert Camps" fill className="object-cover" />
            </div>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <Tent className="h-6 w-6 text-primary" />
                <h3 className="text-xl font-semibold text-gray-800">{t("desertCamps")}</h3>
              </div>
              <p className="text-gray-600">{t("desertCampsDesc")}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
