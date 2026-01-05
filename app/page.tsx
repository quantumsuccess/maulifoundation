import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { WhatWeDoSection } from "@/components/what-we-do-section"
import { MissionValuesSection } from "@/components/mission-values-section"
import { HappinessImpactSection } from "@/components/happiness-impact-section"
import { ArticlesSection } from "@/components/articles-section"
import { FounderSection } from "@/components/founder-section"
import { GallerySection } from "@/components/gallery-section"
import { DonateListSection } from "@/components/donate-list-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main id="main-content">
        <HeroSection />
        <WhatWeDoSection />
        <MissionValuesSection />
        <HappinessImpactSection />
        <ArticlesSection />
        <GallerySection />
        <FounderSection />
        <DonateListSection />
      </main>
      <Footer />
    </div>
  )
}
