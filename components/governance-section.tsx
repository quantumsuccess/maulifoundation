import { Shield, Heart, Users, CheckCircle } from "lucide-react"
import { Card } from "@/components/ui/card"

export function GovernanceSection() {
  return (
    <section 
      id="governance" 
      className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white"
      aria-label="Governance and values"
    >
      <div className="container mx-auto max-w-7xl">
        <header className="text-center mb-16">
          <div className="inline-block mb-4" aria-hidden="true">
            <Shield className="w-12 h-12 text-blue-700 mx-auto" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Governance & Values
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our Pledge of Transparency and Non-Profit Commitment
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Transparency & Integrity */}
          <Card className="p-8 bg-white shadow-lg border-2 border-blue-100">
            <div className="flex items-center mb-6">
              <div className="flex items-center justify-center w-14 h-14 bg-blue-700 rounded-full mr-4">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                Transparency & Integrity
              </h3>
            </div>
            <p className="text-gray-700 mb-6">
              The Mauli Seva Foundation operates with strict financial discipline and ethical standards mandated by its Memorandum of Association.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-blue-700 mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">Strict financial discipline and ethical standards</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-blue-700 mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">Compliance with Companies Act, 2013</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-blue-700 mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">Regular audits and transparent reporting</span>
              </li>
            </ul>
          </Card>

          {/* Non-Profit Commitment */}
          <Card className="p-8 bg-white shadow-lg border-2 border-green-100">
            <div className="flex items-center mb-6">
              <div className="flex items-center justify-center w-14 h-14 bg-green-700 rounded-full mr-4">
                <Heart className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                Non-Profit Commitment
              </h3>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-700">
                <h4 className="font-semibold text-gray-900 mb-2">100% Reinvestment</h4>
                <p className="text-gray-700">100% of our profits and income are applied solely toward the promotion of our objects.</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-700">
                <h4 className="font-semibold text-gray-900 mb-2">No Dividend Policy</h4>
                <p className="text-gray-700">We do not pay dividends or bonuses to members; all funds are reinvested into the foundation's mission.</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg border-l-4 border-purple-700">
                <h4 className="font-semibold text-gray-900 mb-2">Social Responsibility</h4>
                <p className="text-gray-700">We are empowered to contribute to national, religious, charitable, scientific, or public objects.</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Founding Subscribers */}
        <Card className="p-8 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 shadow-lg">
          <div className="flex items-center mb-6">
            <div className="flex items-center justify-center w-14 h-14 bg-blue-700 rounded-full mr-4">
              <Users className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">
              Founding Subscribers
            </h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h4 className="font-bold text-lg text-gray-900 mb-2">Mr. Dnyaneshwar Suresh Borhade</h4>
              <p className="text-gray-600">Founding Member</p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h4 className="font-bold text-lg text-gray-900 mb-2">Mr. Sunil Virendra Kapoor</h4>
              <p className="text-gray-600">Founding Member</p>
            </div>
          </div>
        </Card>

        {/* Social Work Extension */}
        <div className="mt-8 p-6 bg-gradient-to-r from-green-100 to-blue-100 rounded-lg border-l-4 border-green-700">
          <p className="text-lg text-gray-800">
            <strong>Social Work:</strong> Our objects explicitly extend to general social work, allowing us to broaden our impact beyond classrooms.
          </p>
        </div>
      </div>
    </section>
  )
}

