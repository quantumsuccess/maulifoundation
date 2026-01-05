"use client"

import { Users, GraduationCap, Building2, TrendingUp, Quote } from "lucide-react"
import { Card } from "@/components/ui/card"
import Image from "next/image"

export function ImpactSection() {
  return (
    <section 
      className="py-20 px-4 bg-white"
      aria-label="Our impact and achievements"
    >
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Impact
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transforming lives through education, innovation, and social service
          </p>
        </div>

        {/* Impact Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          <Card className="p-6 text-center bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200 shadow-lg">
            <div className="flex items-center justify-center w-16 h-16 bg-blue-700 rounded-full mx-auto mb-4">
              <GraduationCap className="w-8 h-8 text-white" aria-hidden="true" />
            </div>
            <div className="text-3xl md:text-4xl font-bold text-blue-900 mb-2">
              50+
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Institutions</h3>
            <p className="text-sm text-gray-600">Schools & Colleges Planned</p>
          </Card>

          <Card className="p-6 text-center bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-200 shadow-lg">
            <div className="flex items-center justify-center w-16 h-16 bg-green-700 rounded-full mx-auto mb-4">
              <Users className="w-8 h-8 text-white" aria-hidden="true" />
            </div>
            <div className="text-3xl md:text-4xl font-bold text-green-900 mb-2">
              1000+
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Students</h3>
            <p className="text-sm text-gray-600">To Benefit Annually</p>
          </Card>

          <Card className="p-6 text-center bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-200 shadow-lg">
            <div className="flex items-center justify-center w-16 h-16 bg-purple-700 rounded-full mx-auto mb-4">
              <Building2 className="w-8 h-8 text-white" aria-hidden="true" />
            </div>
            <div className="text-3xl md:text-4xl font-bold text-purple-900 mb-2">
              25+
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Programs</h3>
            <p className="text-sm text-gray-600">Education & Research</p>
          </Card>

          <Card className="p-6 text-center bg-gradient-to-br from-orange-50 to-orange-100 border-2 border-orange-200 shadow-lg">
            <div className="flex items-center justify-center w-16 h-16 bg-orange-700 rounded-full mx-auto mb-4">
              <TrendingUp className="w-8 h-8 text-white" aria-hidden="true" />
            </div>
            <div className="text-3xl md:text-4xl font-bold text-orange-900 mb-2">
              100%
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Transparent</h3>
            <p className="text-sm text-gray-600">Fund Allocation</p>
          </Card>
        </div>

        {/* Mission Statement */}
        <Card className="p-0 md:p-0 overflow-hidden shadow-xl relative">
          <div className="absolute inset-0">
            <Image
              src="/images/ngo22.jpeg"
              alt="Our Mission"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-blue-900/80" />
          </div>
          <div className="relative p-8 md:p-12 text-white">
            <div className="max-w-4xl mx-auto text-center">
            <Quote className="w-12 h-12 mx-auto mb-6 text-blue-200" aria-hidden="true" />
            <blockquote className="text-xl md:text-2xl font-medium mb-6 italic">
              "We are dedicated to the promotion and advancement of education in the country, 
              utilizing modern techniques to bridge the gap between potential and opportunity. 
              From computer literacy to advanced research, we are committed to holistic development."
            </blockquote>
            <p className="text-blue-100 font-semibold">— Mauli Seva Foundation</p>
            </div>
          </div>
        </Card>

        {/* Focus Areas */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          <Card className="p-0 border-l-4 border-blue-700 shadow-md overflow-hidden">
            <div className="relative h-48">
              <Image
                src="/images/ngo23.jpeg"
                alt="Education"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Education</h3>
              <p className="text-gray-700">
                Establishing world-class educational institutions from primary to higher education, 
                covering Arts, Commerce, Science, IT, and Business Administration.
              </p>
            </div>
          </Card>

          <Card className="p-0 border-l-4 border-green-700 shadow-md overflow-hidden">
            <div className="relative h-48">
              <Image
                src="/images/ngo24.jpeg"
                alt="Research"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Research</h3>
              <p className="text-gray-700">
                Promoting scientific research and operating data processing centers to create 
                new knowledge and drive innovation in our core areas.
              </p>
            </div>
          </Card>

          <Card className="p-0 border-l-4 border-purple-700 shadow-md overflow-hidden">
            <div className="relative h-48">
              <Image
                src="/images/ngo25.jpeg"
                alt="Social Impact"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Social Impact</h3>
              <p className="text-gray-700">
                Extending our impact beyond classrooms through general social work and community 
                engagement initiatives across Maharashtra and beyond.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}

