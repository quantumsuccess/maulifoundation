"use client"

import { useState } from "react"
import Image from "next/image"

export function FullGallerySection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  // Generate image paths with varying heights for Pinterest-style masonry
  const heightPatterns = [
    "h-64", "h-80", "h-72", "h-96", "h-64", "h-88", "h-72", "h-80",
    "h-96", "h-64", "h-80", "h-72", "h-88", "h-64", "h-96", "h-72",
    "h-80", "h-64", "h-88", "h-96", "h-72", "h-64", "h-80", "h-96",
    "h-72", "h-88", "h-64", "h-80", "h-96", "h-72", "h-64", "h-88",
    "h-80", "h-96", "h-64", "h-72", "h-88"
  ]

  const images = Array.from({ length: 37 }, (_, i) => ({
    id: i + 1,
    src: `/images/ngo${String(i + 1).padStart(2, "0")}.jpeg`,
    alt: `Gallery Image ${i + 1}`,
    height: heightPatterns[i] || "h-72",
  }))

  return (
    <section className="bg-white">
      {/* Header with background image */}
      <div className="relative w-full py-20 px-4 mb-12">
        <div className="absolute inset-0">
          <Image
            src="/images/ngo06.jpeg"
            alt="Gallery Background"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-blue-900/70" />
        </div>
        <div className="container mx-auto max-w-7xl text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Our Gallery
          </h1>
          <p className="text-xl md:text-2xl text-blue-50 max-w-3xl mx-auto">
            Explore the moments and memories from our journey of empowering communities through education and service.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 pb-20">

        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {images.map((image) => (
            <div
              key={image.id}
              className={`relative ${image.height} cursor-pointer group overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 break-inside-avoid mb-4`}
              onClick={() => setSelectedImage(image.src)}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            </div>
          ))}
        </div>

        {/* Modal for enlarged image */}
        {selectedImage && (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 cursor-pointer"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-5xl max-h-[90vh] w-full h-full">
              <Image
                src={selectedImage}
                alt="Enlarged gallery image"
                fill
                className="object-contain"
                sizes="90vw"
              />
            </div>
            <button
              className="absolute top-4 right-4 text-white text-4xl font-bold hover:text-gray-300 focus:outline-none focus:ring-2 focus:ring-white rounded"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image"
            >
              ×
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

