"use client"

import Image from "next/image"
import { Tent, Crown, Sparkles, Star, Award, MapPin } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/contexts/language-context"

export function PremiumServicesSection() {
  const { t, language } = useLanguage()

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/images/pattern.svg')] bg-repeat"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-primary-light/20 px-6 py-3 rounded-full mb-6">
            <Crown className="h-5 w-5 text-primary" />
            <span className="text-sm font-semibold text-primary-dark uppercase tracking-wide">
              {language === "en" ? "Premium Services" : "Servicios Premium"}
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-gray-800 mb-6">{t("ourServices")}</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">{t("servicesDescription")}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Desert Camps */}
          <Card className="group overflow-hidden premium-shadow rounded-3xl border-0 hover:scale-105 transition-all duration-500">
            <div className="relative h-80 overflow-hidden">
              <Image
                src="/images/luxury-desert-camp.webp"
                alt="Desert Camps"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute top-6 left-6">
                <div className="glass-effect p-3 rounded-2xl">
                  <Tent className="h-8 w-8 text-primary-light" />
                </div>
              </div>
              <div className="absolute top-6 right-6 flex gap-2">
                <div className="glass-effect p-2 rounded-full">
                  <Star className="h-4 w-4 text-primary-light" />
                </div>
                <div className="glass-effect p-2 rounded-full">
                  <Award className="h-4 w-4 text-primary-light" />
                </div>
              </div>
            </div>
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary-light/20 rounded-xl">
                  <Tent className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-display font-bold text-gray-800">{t("desertCamps")}</h3>
                <Sparkles className="h-5 w-5 text-primary" />
              </div>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">{t("desertCampsDesc")}</p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-primary" />
                  <span>{t("authenticExperience")}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Crown className="h-4 w-4 text-primary" />
                  <span>{t("luxuryAmenities")}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Desert Tours */}
          <Card className="group overflow-hidden premium-shadow rounded-3xl border-0 hover:scale-105 transition-all duration-500">
            <div className="relative h-80 overflow-hidden">
              <Image
                src="/images/camel-sunset.webp"
                alt="Desert Tours"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute top-6 left-6">
                <div className="glass-effect p-3 rounded-2xl">
                  <MapPin className="h-8 w-8 text-primary-light" />
                </div>
              </div>
              <div className="absolute top-6 right-6 flex gap-2">
                <div className="glass-effect p-2 rounded-full">
                  <Star className="h-4 w-4 text-primary-light" />
                </div>
                <div className="glass-effect p-2 rounded-full">
                  <Award className="h-4 w-4 text-primary-light" />
                </div>
              </div>
            </div>
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary/10 rounded-xl">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-display font-bold text-gray-800">{t("desertTours")}</h3>
                <Sparkles className="h-5 w-5 text-primary" />
              </div>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">{t("desertToursDesc")}</p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-primary" />
                  <span>{t("expertGuides")}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Crown className="h-4 w-4 text-primary" />
                  <span>{t("smallGroups")}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats Section */}
        <div className="mt-24 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl font-display font-bold gradient-text mb-2">800+</div>
            <div className="text-gray-600 font-medium">{t("adventureSeekers")}</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-display font-bold gradient-text mb-2">100+</div>
            <div className="text-gray-600 font-medium">{t("campingExperiencesCount")}</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-display font-bold gradient-text mb-2">5★</div>
            <div className="text-gray-600 font-medium">{t("averageRating")}</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-display font-bold gradient-text mb-2">24/7</div>
            <div className="text-gray-600 font-medium">{t("adventureSupport")}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
