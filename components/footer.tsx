import { Mail, MapPin, Building2, Phone, FileText, Shield, Heart } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer 
      id="contact" 
      className="bg-gray-900 text-white py-12 px-4"
      role="contentinfo"
      aria-label="Site footer"
    >
      <div className="container mx-auto max-w-7xl">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Foundation Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-blue-400">Mauli Seva Foundation</h3>
            <p className="text-gray-300 mb-4 text-sm leading-relaxed">
              A registered Section 8 Company dedicated to the promotion and advancement of education, innovation, and social service.
            </p>
            <div className="flex items-start mb-3">
              <Building2 className="w-5 h-5 text-blue-400 mr-2 mt-0.5 flex-shrink-0" aria-hidden="true" />
              <div>
                <p className="text-gray-300 font-semibold text-sm">Legal Status</p>
                <p className="text-gray-400 text-sm">Section 8 Non-Profit Company</p>
                <p className="text-gray-400 text-sm">Company Limited by Shares</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-blue-400">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-blue-400 transition-colors text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-1">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-blue-400 transition-colors text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-1">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#core-pillars" className="text-gray-300 hover:text-blue-400 transition-colors text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-1">
                  Our Programs
                </Link>
              </li>
              <li>
                <Link href="/#governance" className="text-gray-300 hover:text-blue-400 transition-colors text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-1">
                  Transparency
                </Link>
              </li>
              <li>
                <Link href="/#donate" className="text-gray-300 hover:text-blue-400 transition-colors text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-1">
                  Donate
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-blue-400">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-blue-400 mr-2 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-gray-300 font-semibold text-sm">Registered Office</p>
                  <p className="text-gray-400 text-sm">Maharashtra, India</p>
                </div>
              </div>
              <div className="flex items-start">
                <Mail className="w-5 h-5 text-blue-400 mr-2 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-gray-300 font-semibold text-sm">Email</p>
                  <a 
                    href="mailto:info@maulisevafoundation.org" 
                    className="text-gray-400 hover:text-blue-400 transition-colors text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-1"
                  >
                    info@maulisevafoundation.org
                  </a>
                </div>
              </div>
              <div className="flex items-start">
                <Phone className="w-5 h-5 text-blue-400 mr-2 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-gray-300 font-semibold text-sm">Phone</p>
                  <a 
                    href="tel:+911234567890" 
                    className="text-gray-400 hover:text-blue-400 transition-colors text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-1"
                  >
                    +91-XXXXX-XXXXX
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Legal & Transparency */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-blue-400">Legal & Transparency</h3>
            <div className="space-y-3">
              <div className="flex items-start">
                <Shield className="w-5 h-5 text-blue-400 mr-2 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-gray-300 font-semibold text-sm">Registration</p>
                  <p className="text-gray-400 text-sm">Companies Act, 2013</p>
                </div>
              </div>
              <div className="flex items-start">
                <FileText className="w-5 h-5 text-blue-400 mr-2 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-gray-300 font-semibold text-sm">Documents</p>
                  <p className="text-gray-400 text-sm text-xs">MOA & Annual Reports</p>
                </div>
              </div>
              <div className="flex items-start">
                <Heart className="w-5 h-5 text-blue-400 mr-2 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-gray-300 font-semibold text-sm">Donation Receipt</p>
                  <p className="text-gray-400 text-sm">Section 80G Eligible</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badge */}
        <div className="border-t border-gray-800 pt-6 mb-6">
          <div className="bg-blue-900/30 p-4 rounded-lg border border-blue-700">
            <p className="text-sm text-blue-200 font-semibold mb-2 flex items-center">
              <Shield className="w-4 h-4 mr-2" aria-hidden="true" />
              Trust Assurance
            </p>
            <p className="text-xs text-gray-300 leading-relaxed">
              As a Section 8 Non-Profit Company, 100% of donations go directly to our cause. 
              We do not pay dividends or bonuses to members. All funds are reinvested into education, 
              research, and social service initiatives. Annual reports and financial statements are 
              available upon request.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <p className="text-gray-400 text-sm">
                © {new Date().getFullYear()} Mauli Seva Foundation. All rights reserved.
              </p>
            </div>
            <div className="flex flex-col md:flex-row gap-4 text-sm text-gray-400">
              <p>Incorporated under the Companies Act, 2013</p>
              <span className="hidden md:inline">|</span>
              <Link 
                href="/about" 
                className="hover:text-blue-400 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-1"
              >
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}



