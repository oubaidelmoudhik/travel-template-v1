import { PremiumHeader } from "@/components/premium-header"
import { HeroSlider } from "@/components/hero-slider"
import { PremiumServicesSection } from "@/components/premium-services-section"
import { PremiumToursSection } from "@/components/premium-tours-section"
import { CampingSection } from "@/components/camping-section"
import { PremiumFooter } from "@/components/premium-footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <PremiumHeader />
      <HeroSlider />
      <PremiumServicesSection />
      <PremiumToursSection />
      <CampingSection />
      <PremiumFooter />
    </main>
  )
}
