"use client"

import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PremiumHeader } from "@/components/premium-header"
import { PremiumFooter } from "@/components/premium-footer"
import { useLanguage } from "@/contexts/language-context"
import { CampingList } from "@/components/camping/camping-list"
import { campingExperiences } from "@/lib/camping-data"

export default function CampingPage() {
  const { t } = useLanguage()

  return (
    <main className="min-h-screen">
      <PremiumHeader />

      <section className="py-24 mt-20">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4 mb-12">
            <Link href="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                {t("home")}
              </Button>
            </Link>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-800">
              {t("campingExperiences")}
            </h1>
          </div>

          <CampingList experiences={campingExperiences} columns={2} showBookButton />
        </div>
      </section>

      <PremiumFooter />
    </main>
  )
}
