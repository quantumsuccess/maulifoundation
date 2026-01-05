"use client"

import Image from "next/image"

export function FounderSection() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-shrink-0">
            <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden shadow-xl border-4 border-white">
              <Image
                src="/images/ngo29.jpeg"
                alt="Founding Members"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 192px, 256px"
              />
            </div>
          </div>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Mr. Dnyaneshwar Suresh Borhade
            </h2>
            <p className="text-lg text-gray-600 mb-2">
              Founding Member
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Long-time advocate for educational advancement and social service, dedicated to transforming 
              lives through education, innovation, and community development. Committed to establishing 
              world-class educational institutions and fostering scientific research in Maharashtra and beyond.
            </p>
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Mr. Sunil Virendra Kapoor
              </h3>
              <p className="text-lg text-gray-600 mb-2">
                Founding Member
              </p>
              <p className="text-gray-700 leading-relaxed">
                Passionate about bridging the gap between potential and opportunity through comprehensive 
                education programs, modern infrastructure, and innovative research initiatives.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
