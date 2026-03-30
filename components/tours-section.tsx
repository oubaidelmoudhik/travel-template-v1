"use client"

import Image from "next/image"
import Link from "next/link"
import { Clock, Euro } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/contexts/language-context"
import { tours } from "@/lib/tours-data"

export function ToursSection() {
  const { t, language } = useLanguage()

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">{t("popularTours")}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-12">
          {tours.map((tour) => (
            <Card key={tour.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-64">
                <Image src={tour.image || "/placeholder.svg"} alt={tour.title[language]} fill className="object-cover" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{tour.title[language]}</h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{tour.subtitle[language]}</p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Clock className="h-4 w-4" />
                    <span>{tour.duration}</span>
                  </div>
                  <div className="flex items-center gap-1 text-lg font-semibold text-primary">
                    <Euro className="h-5 w-5" />
                    <span>{tour.price}</span>
                    <span className="text-sm text-gray-500 ml-1">{t("perPerson")}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Link href={`/tours/${tour.id}`} className="flex-1">
                    <Button variant="outline" className="w-full bg-transparent">
                      {t("viewAllTours")}
                    </Button>
                  </Link>
                  <Button className="flex-1 bg-primary hover:bg-primary-dark">{t("bookTour")}</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Link href="/tours">
            <Button
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary/5 bg-transparent"
            >
              {t("viewAllTours")}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
