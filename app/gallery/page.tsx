"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { FullGallerySection } from "@/components/full-gallery-section"

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main id="main-content">
        <FullGallerySection />
      </main>
      <Footer />
    </div>
  )
}

