"use client"

import { useParams } from "next/navigation"
import { PremiumHeader } from "@/components/premium-header"
import { PremiumFooter } from "@/components/premium-footer"
import { TourDetail } from "@/components/tours/tour-detail"
import { tours } from "@/lib/tours-data"

export default function TourDetailPage() {
  const params = useParams()
  const tour = tours.find((tour) => tour.id === params.id)
  
  // Get related tours (excluding current)
  const relatedTours = tours.filter((t) => t.id !== params.id).slice(0, 3)

  if (!tour) {
    return (
      <main className="min-h-screen">
        <PremiumHeader />
        <div className="container mx-auto px-4 py-16 text-center mt-20">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Tour not found</h1>
        </div>
        <PremiumFooter />
      </main>
    )
  }

  return (
    <main className="min-h-screen">
      <PremiumHeader />
      <TourDetail tour={tour} relatedTours={relatedTours} />
      <PremiumFooter />
    </main>
  )
}
