import { Globe, Microscope, Database, Handshake, Zap } from "lucide-react"
import { Card } from "@/components/ui/card"

export function GlobalOutlookSection() {
  return (
    <section 
      id="global-outlook" 
      className="py-20 px-4 bg-white"
      aria-label="Global outlook and innovation"
    >
      <div className="container mx-auto max-w-7xl">
        <header className="text-center mb-16">
          <div className="inline-block mb-4" aria-hidden="true">
            <Globe className="w-12 h-12 text-blue-700 mx-auto" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Global Outlook: Innovation & Research
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are not just about teaching; we are about creating new knowledge
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Research & Development */}
          <Card className="p-8 bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200 shadow-lg">
            <div className="flex items-center mb-6">
              <div className="flex items-center justify-center w-14 h-14 bg-blue-700 rounded-full mr-4">
                <Microscope className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                Research & Development
              </h3>
            </div>
            <p className="text-gray-700 mb-6 text-lg">
              We undertake and promote scientific research relating to our main areas of business.
            </p>
            <div className="space-y-4">
              <div className="flex items-start">
                <Microscope className="w-5 h-5 text-blue-700 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Scientific Research</h4>
                  <p className="text-gray-600">Promoting and undertaking research in our core areas of focus</p>
                </div>
              </div>
              <div className="flex items-start">
                <Database className="w-5 h-5 text-blue-700 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Data & Information</h4>
                  <p className="text-gray-600">Operation of data processing centers and information centres</p>
                </div>
              </div>
            </div>
          </Card>

          {/* International Collaboration */}
          <Card className="p-8 bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-200 shadow-lg">
            <div className="flex items-center mb-6">
              <div className="flex items-center justify-center w-14 h-14 bg-green-700 rounded-full mr-4">
                <Handshake className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                International Collaboration
              </h3>
            </div>
            <p className="text-gray-700 mb-6 text-lg">
              We strive for global standards through strategic partnerships and technology transfer.
            </p>
            <div className="space-y-4">
              <div className="flex items-start">
                <Handshake className="w-5 h-5 text-green-700 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Strategic Partnerships</h4>
                  <p className="text-gray-600">Entering into agreements with Indian and foreign individuals or corporations for technical assistance</p>
                </div>
              </div>
              <div className="flex items-start">
                <Zap className="w-5 h-5 text-green-700 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Technology Transfer</h4>
                  <p className="text-gray-600">Collaborating on technical know-how and patent rights to further our main objects</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="mt-12 p-8 bg-gray-50 rounded-lg border-l-4 border-blue-700">
          <p className="text-lg text-gray-700 italic">
            "Our commitment to research and innovation ensures that we stay at the forefront of educational excellence, 
            bridging local expertise with global knowledge to create lasting impact."
          </p>
        </div>
      </div>
    </section>
  )
}

