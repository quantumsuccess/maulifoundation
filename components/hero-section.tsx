"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export function HeroSection() {
  return (
    <section 
      className="relative w-full h-[600px] md:h-[700px]"
      aria-label="Hero section"
    >
      {/* Hero Image Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/ngo01.jpeg"
          alt="Mauli Seva Foundation - Empowering Communities"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>
      
      {/* Overlay Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
          Mauli Seva Foundation
        </h1>
        <p className="text-lg md:text-xl text-white max-w-3xl mb-8 px-4">
          Empowering generations through education, innovation, and social service. Building a brighter future by establishing world-class educational institutions and fostering scientific research in Maharashtra and beyond.
        </p>
        <Link href="/#donate">
          <Button
            size="lg"
            className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-6 text-lg font-semibold shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-900 focus:ring-offset-2"
            aria-label="Donate to Mauli Seva Foundation"
          >
            DONATE TODAY
          </Button>
        </Link>
      </div>
    </section>
  )
}

