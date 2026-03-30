"use client"

import Link from "next/link"
import Image from "next/image"
import { Clock, ArrowLeft, Check, X, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ImageGallery } from "@/components/image-gallery"
import { useLanguage } from "@/contexts/language-context"
import { Tour } from "@/lib/tours-data"
import { BookingSidebar } from "@/components/booking/booking-sidebar"
import { TourCard } from "./tour-card"

export interface TourDetailProps {
  tour: Tour
  relatedTours?: Tour[]
  className?: string
}

export function TourDetail({ tour, relatedTours = [], className }: TourDetailProps) {
  const { t, language } = useLanguage()

  return (
    <div className={`min-h-screen ${className || ""}`}>
      <section className="py-8 mt-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-8">
            <Link href="/tours">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                {t("tours")}
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="relative h-96 mb-6 rounded-lg overflow-hidden">
                <Image
                  src={tour.image || "/placeholder.svg"}
                  alt={tour.title[language]}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-800">
                    {tour.title[language]}
                  </h1>
                  <p className="text-gray-500 mt-1">{tour.subtitle[language]}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock className="h-5 w-5" />
                  <span>{tour.duration}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 text-primary-light fill-current" />
                  <span className="font-semibold">{tour.rating}</span>
                  <span className="text-gray-500 text-sm">({tour.reviews} reviews)</span>
                </div>
                <div className="text-2xl font-bold text-primary">
                  {t("contactForPrice")}
                </div>
              </div>

              {/* Image Gallery */}
              <ImageGallery images={tour.gallery} title={tour.title[language]} />

              {/* Itinerary */}
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {t("itinerary")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {tour.itinerary.map((day) => (
                      <div
                        key={day.day}
                        className="border-l-4 border-primary-light pl-4"
                      >
                        <h4 className="font-semibold text-gray-800 mb-2">
                          Day {day.day}: {day.title}
                        </h4>
                        <p className="text-gray-600 mb-2">{day.description}</p>
                        {day.highlights.length > 0 && (
                          <ul className="flex flex-wrap gap-2 mt-2">
                            {day.highlights.map((highlight, idx) => (
                              <li
                                key={idx}
                                className="text-xs bg-primary-light/20 text-primary-dark px-2 py-1 rounded-full"
                              >
                                {highlight}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Included/Not Included */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-secondary flex items-center gap-2">
                      <Check className="h-5 w-5" />
                      {t("included")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {tour.included.map((item, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <Check className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                          <span className="text-gray-600">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-red-600 flex items-center gap-2">
                      <X className="h-5 w-5" />
                      {t("notIncluded")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {tour.excluded.map((item, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <X className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-600">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>

              {/* Why Choose This Tour */}
              <Card>
                <CardHeader>
                  <CardTitle>{t("whyChoose")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {tour.highlights.map((highlight, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-gray-600">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Booking Sidebar */}
            <div className="lg:col-span-1">
              <BookingSidebar
                itemName={tour.title[language]}
                itemId={tour.id}
                itemType="tour"
                duration={tour.duration}
                rating={tour.rating}
                reviews={tour.reviews}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Related Tours */}
      {relatedTours.length > 0 && (
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-gray-800 mb-8">
              Related Tours
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedTours.slice(0, 3).map((relatedTour) => (
                <TourCard key={relatedTour.id} tour={relatedTour} variant="compact" />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
