"use client"

import Link from "next/link"
import { GraduationCap, Building2, Users } from "lucide-react"
import Image from "next/image"

export function WhatWeDoSection() {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What We Do
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Small acts of dedication scale into powerful movements. Here you'll find our initiatives, 
            programs, and impact designed to help transform education and empower communities through 
            world-class institutions and innovative research.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Comprehensive Education */}
          <div className="bg-white">
            <div className="relative h-64 mb-4 rounded-lg overflow-hidden">
              <Image
                src="/images/ngo03.jpeg"
                alt="Comprehensive Education"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-blue-700/40 flex items-center justify-center">
                <GraduationCap className="w-24 h-24 text-white drop-shadow-lg" aria-hidden="true" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Comprehensive Education
            </h3>
            <p className="text-gray-600 mb-4">
              Establishing and managing schools, colleges, and higher-level academies covering Arts, 
              Commerce, Sciences, IT, and Business Administration. From computer literacy centers to 
              advanced research institutions, we bridge the gap between potential and opportunity.
            </p>
            <Link 
              href="/#core-pillars" 
              className="text-blue-700 hover:text-blue-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-700 rounded"
            >
              Read more →
            </Link>
          </div>

          {/* Infrastructure & Welfare */}
          <div className="bg-white">
            <div className="relative h-64 mb-4 rounded-lg overflow-hidden">
              <Image
                src="/images/ngo04.jpeg"
                alt="Infrastructure & Welfare"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-green-700/40 flex items-center justify-center">
                <Building2 className="w-24 h-24 text-white drop-shadow-lg" aria-hidden="true" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Infrastructure & Welfare
            </h3>
            <p className="text-gray-600 mb-4">
              Creating supportive learning environments through reading rooms, libraries, hostels, 
              and boarding houses. Utilizing modern electronic and mechanical techniques to advance 
              learning and knowledge, ensuring every student has access to world-class facilities.
            </p>
            <Link 
              href="/#core-pillars" 
              className="text-blue-700 hover:text-blue-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-700 rounded"
            >
              Read more →
            </Link>
          </div>

          {/* Research & Innovation */}
          <div className="bg-white">
            <div className="relative h-64 mb-4 rounded-lg overflow-hidden">
              <Image
                src="/images/ngo05.jpeg"
                alt="Research & Innovation"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-purple-700/40 flex items-center justify-center">
                <Users className="w-24 h-24 text-white drop-shadow-lg" aria-hidden="true" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Research & Innovation
            </h3>
            <p className="text-gray-600 mb-4">
              Promoting scientific research and operating data processing centers. Acquiring services 
              of professors and professionals from within the country and abroad. Fostering international 
              collaboration for technical assistance and knowledge transfer.
            </p>
            <Link 
              href="/#global-outlook" 
              className="text-blue-700 hover:text-blue-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-700 rounded"
            >
              Read more →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
