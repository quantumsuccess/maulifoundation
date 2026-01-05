import { Shield, CheckCircle, Award, FileCheck } from "lucide-react"
import { Card } from "@/components/ui/card"

export function TrustBadgeSection() {
  return (
    <section 
      className="py-12 px-4 bg-gradient-to-r from-blue-50 to-blue-100 border-y border-blue-200"
      aria-label="Trust and certification badges"
    >
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          <Card className="p-4 md:p-6 bg-white text-center shadow-md hover:shadow-lg transition-shadow">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                <Shield className="w-6 h-6 md:w-8 md:h-8 text-blue-700" aria-hidden="true" />
              </div>
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-1">Section 8 Registered</h3>
              <p className="text-xs text-gray-600">Non-Profit Company</p>
            </div>
          </Card>

          <Card className="p-4 md:p-6 bg-white text-center shadow-md hover:shadow-lg transition-shadow">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-green-100 rounded-full flex items-center justify-center mb-3">
                <CheckCircle className="w-6 h-6 md:w-8 md:h-8 text-green-700" aria-hidden="true" />
              </div>
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-1">100% Transparent</h3>
              <p className="text-xs text-gray-600">All funds to cause</p>
            </div>
          </Card>

          <Card className="p-4 md:p-6 bg-white text-center shadow-md hover:shadow-lg transition-shadow">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-purple-100 rounded-full flex items-center justify-center mb-3">
                <Award className="w-6 h-6 md:w-8 md:h-8 text-purple-700" aria-hidden="true" />
              </div>
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-1">Legal Compliance</h3>
              <p className="text-xs text-gray-600">Companies Act 2013</p>
            </div>
          </Card>

          <Card className="p-4 md:p-6 bg-white text-center shadow-md hover:shadow-lg transition-shadow">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-orange-100 rounded-full flex items-center justify-center mb-3">
                <FileCheck className="w-6 h-6 md:w-8 md:h-8 text-orange-700" aria-hidden="true" />
              </div>
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-1">Donation Receipt</h3>
              <p className="text-xs text-gray-600">Tax deductible</p>
            </div>
          </Card>
        </div>
        
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-700">
            <strong>Trust Assurance:</strong> As a Section 8 Non-Profit Company, 100% of donations go directly to our cause. 
            We do not pay dividends or bonuses to members.
          </p>
        </div>
      </div>
    </section>
  )
}


