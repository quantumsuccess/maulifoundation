"use client"

import { Shield, Handshake, Heart } from "lucide-react"
import Image from "next/image"

export function MissionValuesSection() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Mission & Values
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Every initiative we launch is crafted to strengthen educational foundations and steward 
            resources responsibly. By promoting transparency, innovation, and collaboration, we aim 
            to transform education and create lasting impact across Maharashtra and beyond.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Transparency & Stewardship */}
          <div className="bg-white p-8 rounded-lg shadow-md overflow-hidden">
            <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
              <Image
                src="/images/ngo19.jpeg"
                alt="Transparency & Stewardship"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="flex items-center mb-4">
              <Shield className="w-8 h-8 text-blue-700 mr-3" aria-hidden="true" />
              <h3 className="text-xl font-bold text-gray-900">
                Transparency & Stewardship
              </h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              We operate with strict financial discipline and ethical standards mandated by our Memorandum 
              of Association. As a Section 8 Non-Profit Company, 100% of our profits and income are applied 
              solely toward the promotion of our objects. We do not pay dividends or bonuses to members—all 
              funds are reinvested into education, research, and social service initiatives.
            </p>
          </div>

          {/* International Collaboration */}
          <div className="bg-white p-8 rounded-lg shadow-md overflow-hidden">
            <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
              <Image
                src="/images/ngo20.jpeg"
                alt="Global Collaboration"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="flex items-center mb-4">
              <Handshake className="w-8 h-8 text-green-700 mr-3" aria-hidden="true" />
              <h3 className="text-xl font-bold text-gray-900">
                Global Collaboration
              </h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              We strive for global standards by entering into agreements with Indian and foreign individuals 
              or corporations for technical assistance. We collaborate on technical know-how and patent rights 
              to further our main objects. By acquiring services of professors, lecturers, and management 
              professionals from both within the country and abroad, we ensure world-class educational standards.
            </p>
          </div>

          {/* Social Impact */}
          <div className="bg-white p-8 rounded-lg shadow-md overflow-hidden">
            <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
              <Image
                src="/images/ngo21.jpeg"
                alt="Social Impact"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="flex items-center mb-4">
              <Heart className="w-8 h-8 text-red-700 mr-3" aria-hidden="true" />
              <h3 className="text-xl font-bold text-gray-900">
                Social Impact
              </h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Our objects explicitly extend to general social work, allowing us to broaden our impact beyond 
              classrooms. We are empowered to contribute to national, religious, charitable, scientific, or 
              public objects. From establishing educational institutions to promoting research and supporting 
              student welfare, we are committed to holistic development and community transformation.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
