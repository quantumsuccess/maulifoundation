import { Heart, Users, Mail, HandHeart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export function CallToActionSection() {
  return (
    <section 
      id="donate"
      className="py-20 px-4 bg-gradient-to-br from-gray-50 to-blue-50"
      aria-label="Get involved and support our cause"
    >
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Join Us in Our Mission
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Together, we can build a brighter future through education, innovation, and social service
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Donate Card */}
          <Card className="p-8 bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-200 shadow-xl hover:shadow-2xl transition-shadow">
            <div className="flex items-center mb-6">
              <div className="flex items-center justify-center w-16 h-16 bg-red-600 rounded-full mr-4">
                <Heart className="w-8 h-8 text-white" aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Make a Donation</h3>
            </div>
            <p className="text-gray-700 mb-6 text-lg">
              Your contribution directly supports our educational initiatives, research programs, 
              and infrastructure development. 100% of donations go to our cause.
            </p>
            <div className="space-y-4 mb-6">
              <div className="p-4 bg-white rounded-lg border-l-4 border-red-600">
                <p className="text-sm font-semibold text-gray-900 mb-1">Tax Benefits</p>
                <p className="text-sm text-gray-600">Donations are eligible for tax deduction under Section 80G</p>
              </div>
              <div className="p-4 bg-white rounded-lg border-l-4 border-green-600">
                <p className="text-sm font-semibold text-gray-900 mb-1">Transparency</p>
                <p className="text-sm text-gray-600">Receive donation receipts and impact reports</p>
              </div>
            </div>
            <Link href="/#contact">
              <Button
                size="lg"
                className="w-full bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg font-semibold shadow-lg focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2"
                aria-label="Donate to Mauli Seva Foundation"
              >
                <Heart className="w-5 h-5 mr-2 inline" aria-hidden="true" />
                Donate Now
              </Button>
            </Link>
          </Card>

          {/* Volunteer Card */}
          <Card className="p-8 bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200 shadow-xl hover:shadow-2xl transition-shadow">
            <div className="flex items-center mb-6">
              <div className="flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mr-4">
                <HandHeart className="w-8 h-8 text-white" aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Volunteer With Us</h3>
            </div>
            <p className="text-gray-700 mb-6 text-lg">
              Join our team of dedicated volunteers and contribute your skills, time, and passion 
              to make a meaningful impact in education and social service.
            </p>
            <div className="space-y-4 mb-6">
              <div className="p-4 bg-white rounded-lg border-l-4 border-blue-600">
                <p className="text-sm font-semibold text-gray-900 mb-1">Teaching & Mentoring</p>
                <p className="text-sm text-gray-600">Share your expertise with students</p>
              </div>
              <div className="p-4 bg-white rounded-lg border-l-4 border-purple-600">
                <p className="text-sm font-semibold text-gray-900 mb-1">Skill Development</p>
                <p className="text-sm text-gray-600">Help in technical training programs</p>
              </div>
            </div>
            <Link href="/#contact">
              <Button
                size="lg"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg font-semibold shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
                aria-label="Volunteer with Mauli Seva Foundation"
              >
                <Users className="w-5 h-5 mr-2 inline" aria-hidden="true" />
                Become a Volunteer
              </Button>
            </Link>
          </Card>
        </div>

        {/* Partnership Opportunities */}
        <Card className="p-8 bg-white shadow-lg border-2 border-gray-200">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center mb-4">
                <Mail className="w-6 h-6 text-blue-700 mr-3" aria-hidden="true" />
                <h3 className="text-2xl font-bold text-gray-900">Partnership Opportunities</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Interested in partnering with us? We welcome collaborations with educational institutions, 
                corporations, and individuals who share our vision of transforming education.
              </p>
              <p className="text-sm text-gray-600">
                <strong>Areas:</strong> Strategic partnerships, technical assistance, faculty collaboration, 
                research projects, and infrastructure support.
              </p>
            </div>
            <Link href="/#contact">
              <Button
                size="lg"
                className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-6 text-lg font-semibold shadow-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2 whitespace-nowrap"
                aria-label="Contact us for partnerships"
              >
                Partner With Us
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </section>
  )
}


