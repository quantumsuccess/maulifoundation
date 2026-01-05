"use client"

import { BookOpen, Building2, GraduationCap, Users, Library, Laptop } from "lucide-react"
import { Card } from "@/components/ui/card"
import Image from "next/image"

export function CorePillarsSection() {
  return (
    <section 
      id="core-pillars" 
      className="py-20 px-4 bg-gray-50"
      aria-label="Core pillars of our foundation"
    >
      <div className="container mx-auto max-w-7xl">
        <header className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Core Pillars
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Three fundamental areas that drive our mission to transform education and empower communities
          </p>
        </header>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Comprehensive Education */}
          <Card className="p-0 bg-white shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
            <div className="relative h-48">
              <Image
                src="/images/ngo26.jpeg"
                alt="Comprehensive Education"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="p-8">
            <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6" aria-hidden="true">
              <GraduationCap className="w-8 h-8 text-blue-700" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              A. Comprehensive Education
            </h3>
            <p className="text-gray-600 mb-6">
              We believe education is the foundation of progress. Our roadmap includes establishing and managing:
            </p>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <BookOpen className="w-5 h-5 text-blue-700 mr-2 mt-0.5 flex-shrink-0" />
                <span><strong>Academic Institutions:</strong> Schools, colleges, and higher-level academies</span>
              </li>
              <li className="flex items-start">
                <Laptop className="w-5 h-5 text-blue-700 mr-2 mt-0.5 flex-shrink-0" />
                <span><strong>Skill Development:</strong> Computer literacy centers and technical training centers</span>
              </li>
              <li className="flex items-start">
                <Building2 className="w-5 h-5 text-blue-700 mr-2 mt-0.5 flex-shrink-0" />
                <span><strong>Diverse Disciplines:</strong> Covering Arts, Commerce, Research, Sciences, IT, and Business Administration</span>
              </li>
            </ul>
            </div>
          </Card>

          {/* Student Infrastructure & Welfare */}
          <Card className="p-0 bg-white shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
            <div className="relative h-48">
              <Image
                src="/images/ngo27.jpeg"
                alt="Student Infrastructure & Welfare"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="p-8">
            <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6" aria-hidden="true">
              <Building2 className="w-8 h-8 text-green-700" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              B. Student Infrastructure & Welfare
            </h3>
            <p className="text-gray-600 mb-6">
              Learning requires a supportive environment. We are committed to setting up:
            </p>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <Library className="w-5 h-5 text-green-700 mr-2 mt-0.5 flex-shrink-0" />
                <span><strong>Facilities:</strong> Reading rooms, libraries, and centers of learning</span>
              </li>
              <li className="flex items-start">
                <Building2 className="w-5 h-5 text-green-700 mr-2 mt-0.5 flex-shrink-0" />
                <span><strong>Accommodation:</strong> Hostels and boarding houses to support students from various regions</span>
              </li>
              <li className="flex items-start">
                <Laptop className="w-5 h-5 text-green-700 mr-2 mt-0.5 flex-shrink-0" />
                <span><strong>Modern Tech:</strong> Utilizing electronic and mechanical techniques to advance learning and knowledge</span>
              </li>
            </ul>
            </div>
          </Card>

          {/* Faculty Excellence */}
          <Card className="p-0 bg-white shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
            <div className="relative h-48">
              <Image
                src="/images/ngo28.jpeg"
                alt="Faculty Excellence"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="p-8">
            <div className="flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-6" aria-hidden="true">
              <Users className="w-8 h-8 text-purple-700" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              C. Faculty Excellence
            </h3>
            <p className="text-gray-600 mb-6">
              To ensure the most effective education programs, we prioritize:
            </p>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <Users className="w-5 h-5 text-purple-700 mr-2 mt-0.5 flex-shrink-0" />
                <span><strong>Global Talent:</strong> Acquiring services of professors, lecturers, and management professionals from both within the country and abroad</span>
              </li>
              <li className="flex items-start">
                <GraduationCap className="w-5 h-5 text-purple-700 mr-2 mt-0.5 flex-shrink-0" />
                <span><strong>Strategic Teaching:</strong> Deciding courses and teaching strategies that meet modern educational standards</span>
              </li>
            </ul>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}

