"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  // Show only 4-5 images on home page
  const previewImages = [
    { id: 1, src: "/images/ngo01.jpeg", alt: "Gallery Image 1", height: "h-72" },
    { id: 2, src: "/images/ngo02.jpeg", alt: "Gallery Image 2", height: "h-80" },
    { id: 3, src: "/images/ngo03.jpeg", alt: "Gallery Image 3", height: "h-64" },
    { id: 4, src: "/images/ngo04.jpeg", alt: "Gallery Image 4", height: "h-96" },
    { id: 5, src: "/images/ngo05.jpeg", alt: "Gallery Image 5", height: "h-88" },
  ]

  return (
    <section id="gallery" className="bg-white">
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
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our Gallery
          </h2>
          <p className="text-lg md:text-xl text-blue-50 max-w-3xl mx-auto">
            Explore the moments and memories from our journey of empowering communities through education and service.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 pb-20">

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-12">
          {previewImages.map((image) => (
            <div
              key={image.id}
              className={`relative ${image.height} cursor-pointer group overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-300`}
              onClick={() => setSelectedImage(image.src)}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/gallery">
            <Button
              size="lg"
              className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-6 text-lg font-semibold shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2"
            >
              View Full Gallery
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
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

