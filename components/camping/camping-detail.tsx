"use client"

import Link from "next/link"
import Image from "next/image"
import { Clock, ArrowLeft, MapPin, Calendar, Star, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ImageGallery } from "@/components/image-gallery"
import { useLanguage } from "@/contexts/language-context"
import { CampingExperience } from "@/lib/camping-data"
import { BookingSidebar } from "@/components/booking/booking-sidebar"
import { CampingCard } from "./camping-card"

export interface CampingDetailProps {
  experience: CampingExperience
  relatedExperiences?: CampingExperience[]
  className?: string
}

export function CampingDetail({
  experience,
  relatedExperiences = [],
  className,
}: CampingDetailProps) {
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

  return (
    <div className={`min-h-screen ${className || ""}`}>
      <section className="py-24 mt-20">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4 mb-8">
            <Link href="/camping">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                {t("camping")}
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="relative h-96 mb-8 rounded-3xl overflow-hidden">
                <Image
                  src={experience.image || "/placeholder.svg"}
                  alt={experience.title[language]}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-6 left-6">
                  <Badge
                    className={`${getDifficultyColor(experience.difficulty)} px-4 py-2 text-sm font-semibold`}
                  >
                    {experience.difficulty}
                  </Badge>
                </div>
              </div>

              <h1 className="text-4xl font-display font-bold text-gray-800 mb-2">
                {experience.title[language]}
              </h1>
              <p className="text-gray-500 text-lg mb-6">{experience.location}</p>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <Clock className="h-6 w-6 text-secondary mx-auto mb-2" />
                  <div className="text-sm font-semibold text-gray-700">Duration</div>
                  <div className="text-sm text-gray-600">{experience.duration}</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <MapPin className="h-6 w-6 text-accent mx-auto mb-2" />
                  <div className="text-sm font-semibold text-gray-700">
                    {t("departureCities")}
                  </div>
                  <div className="text-sm text-gray-600">
                    {experience.departureCities[0]}
                  </div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <Calendar className="h-6 w-6 text-secondary mx-auto mb-2" />
                  <div className="text-sm font-semibold text-gray-700">{t("season")}</div>
                  <div className="text-sm text-gray-600">
                    {experience.season.replace("-", " ")}
                  </div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <Star className="h-6 w-6 text-primary mx-auto mb-2" />
                  <div className="text-sm font-semibold text-gray-700">Difficulty</div>
                  <div className="text-sm text-gray-600">{experience.difficulty}</div>
                </div>
              </div>

              {/* Image Gallery */}
              {experience.gallery && experience.gallery.length > 0 && (
                <ImageGallery
                  images={experience.gallery}
                  title={experience.title[language]}
                />
              )}

              {/* Activities */}
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {t("activities")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {experience.activities[language].map((activity, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                        <span className="text-gray-600">{activity}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Why Special & Best For */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-secondary">{t("whySpecial")}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 leading-relaxed">
                      {experience.whySpecial[language]}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-accent">{t("bestFor")}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 leading-relaxed">
                      {experience.bestFor[language]}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Booking Sidebar */}
            <div className="lg:col-span-1">
              <BookingSidebar
                itemName={experience.title[language]}
                itemId={experience.id}
                itemType="camping"
                duration={experience.duration}
                difficulty={experience.difficulty}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Related Experiences */}
      {relatedExperiences.length > 0 && (
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-gray-800 mb-8">
              Related Camping Experiences
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedExperiences.slice(0, 3).map((related) => (
                <CampingCard
                  key={related.id}
                  experience={related}
                  variant="compact"
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
