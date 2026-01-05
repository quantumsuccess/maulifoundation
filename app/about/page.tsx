"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Building2, Target, Shield, Heart } from "lucide-react"
import Image from "next/image"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main id="main-content">
        {/* Hero Section */}
        <section 
          className="relative w-full py-20 px-4"
          aria-label="About page header"
        >
          <div className="absolute inset-0">
            <Image
              src="/images/ngo09.jpeg"
              alt="About Mauli Seva Foundation"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-blue-900/70" />
          </div>
          <div className="container mx-auto max-w-6xl text-center relative z-10">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              About Us
            </h1>
            <p className="text-xl md:text-2xl text-blue-50 max-w-3xl mx-auto">
              Building a brighter future through education, innovation, and social service
            </p>
          </div>
        </section>

      {/* Who We Are */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8 items-center mb-8">
            <div className="relative h-64 md:h-96 rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/images/ngo10.jpeg"
                alt="Who We Are"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <Card className="bg-white p-8 md:p-12 shadow-lg border-2 border-blue-100">
              <div className="flex items-center mb-8">
                <div className="flex items-center justify-center w-16 h-16 bg-blue-700 rounded-full mr-6" aria-hidden="true">
                  <Building2 className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  Who We Are
                </h2>
              </div>
            </Card>
          </div>
          <Card className="bg-white p-8 md:p-12 shadow-lg border-2 border-blue-100">
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                <strong>Mauli Seva Foundation</strong> is a registered Section 8 Company (Non-Profit Organization) 
                incorporated under the Companies Act, 2013. Headquartered in Maharashtra, we function with the 
                primary objective of serving society through educational and social initiatives.
              </p>
              <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-700 my-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Legal Integrity</h3>
                <p className="text-gray-700">
                  As a Section 8 company, we operate strictly for the promotion of our objects, ensuring that 
                  all resources are dedicated to our cause. This legal structure guarantees transparency, 
                  accountability, and a commitment to our non-profit mission.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8 items-center mb-8">
            <Card className="bg-white p-8 md:p-12 shadow-lg border-2 border-green-100 order-2 md:order-1">
              <div className="flex items-center mb-8">
                <div className="flex items-center justify-center w-16 h-16 bg-green-700 rounded-full mr-6" aria-hidden="true">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  Our Mission
                </h2>
              </div>
            </Card>
            <div className="relative h-64 md:h-96 rounded-lg overflow-hidden shadow-lg order-1 md:order-2">
              <Image
                src="/images/ngo11.jpeg"
                alt="Our Mission"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
          <Card className="bg-white p-8 md:p-12 shadow-lg border-2 border-green-100">
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                To promote, establish, and administer educational institutions that cater to diverse fields 
                such as from Arts and Commerce to Science and Information Technology. We aim to develop study 
                centres that are considered appropriate for national and international advancement.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="p-6 bg-white rounded-lg shadow-md">
                  <div className="relative h-40 mb-4 rounded-lg overflow-hidden">
                    <Image
                      src="/images/ngo12.jpeg"
                      alt="Comprehensive Education"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Comprehensive Education</h3>
                  <p className="text-gray-700">
                    From computer literacy to advanced research, we are committed to holistic development 
                    across all fields of study.
                  </p>
                </div>
                <div className="p-6 bg-white rounded-lg shadow-md">
                  <div className="relative h-40 mb-4 rounded-lg overflow-hidden">
                    <Image
                      src="/images/ngo13.jpeg"
                      alt="Modern Techniques"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Modern Techniques</h3>
                  <p className="text-gray-700">
                    Utilizing modern techniques to bridge the gap between potential and opportunity, 
                    ensuring world-class education standards.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-white p-8 shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
              <div className="relative h-48 mb-6 rounded-lg overflow-hidden">
                <Image
                  src="/images/ngo14.jpeg"
                  alt="Transparency"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6 mx-auto" aria-hidden="true">
                <Shield className="w-8 h-8 text-blue-700" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Transparency</h3>
              <p className="text-gray-700">
                Operating with strict financial discipline and ethical standards. Every resource 
                is dedicated to our mission with complete transparency.
              </p>
            </Card>

            <Card className="bg-white p-8 shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
              <div className="relative h-48 mb-6 rounded-lg overflow-hidden">
                <Image
                  src="/images/ngo15.jpeg"
                  alt="Commitment"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6 mx-auto" aria-hidden="true">
                <Heart className="w-8 h-8 text-green-700" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Commitment</h3>
              <p className="text-gray-700">
                100% of profits and income are applied solely toward the promotion of our objects. 
                No dividends, no bonuses—only reinvestment in our cause.
              </p>
            </Card>

            <Card className="bg-white p-8 shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
              <div className="relative h-48 mb-6 rounded-lg overflow-hidden">
                <Image
                  src="/images/ngo16.jpeg"
                  alt="Excellence"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-6 mx-auto" aria-hidden="true">
                <Building2 className="w-8 h-8 text-purple-700" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Excellence</h3>
              <p className="text-gray-700">
                Striving for world-class standards in education, research, and infrastructure 
                development. Quality is never compromised.
              </p>
            </Card>

            <Card className="bg-white p-8 shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
              <div className="relative h-48 mb-6 rounded-lg overflow-hidden">
                <Image
                  src="/images/ngo17.jpeg"
                  alt="Social Impact"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-6 mx-auto" aria-hidden="true">
                <Target className="w-8 h-8 text-orange-700" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Social Impact</h3>
              <p className="text-gray-700">
                Extending our impact beyond classrooms through general social work and community 
                engagement initiatives.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="relative py-16 px-4">
        <div className="absolute inset-0">
          <Image
            src="/images/ngo18.jpeg"
            alt="Join Us"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-blue-900/80" />
        </div>
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Join Us in Our Mission
          </h2>
          <p className="text-xl text-blue-50 mb-8">
            Together, we can build a brighter future through education, innovation, and social service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/#contact"
              className="inline-block px-8 py-4 bg-white text-blue-700 font-semibold rounded-lg hover:bg-blue-50 transition-colors shadow-lg"
            >
              Get Involved
            </a>
            <a
              href="/"
              className="inline-block px-8 py-4 bg-blue-900 text-white font-semibold rounded-lg hover:bg-blue-800 transition-colors border-2 border-white/30"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  )
}

