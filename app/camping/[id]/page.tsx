"use client"

import { useParams } from "next/navigation"
import { PremiumHeader } from "@/components/premium-header"
import { PremiumFooter } from "@/components/premium-footer"
import { CampingDetail } from "@/components/camping/camping-detail"
import { campingExperiences } from "@/lib/camping-data"

export default function CampingDetailPage() {
  const params = useParams()
  const experience = campingExperiences.find((e) => e.id === params.id)
  
  // Get related experiences (excluding current)
  const relatedExperiences = campingExperiences
    .filter((e) => e.id !== params.id)
    .slice(0, 3)

  if (!experience) {
    return (
      <main className="min-h-screen">
        <PremiumHeader />
        <div className="container mx-auto px-6 py-24 text-center mt-20">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            Camping experience not found
          </h1>
        </div>
        <PremiumFooter />
      </main>
    )
  }

  return (
    <main className="min-h-screen">
      <PremiumHeader />
      <CampingDetail experience={experience} relatedExperiences={relatedExperiences} />
      <PremiumFooter />
    </main>
  )
}
