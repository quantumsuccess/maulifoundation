import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart } from "lucide-react"

interface Donor {
  id: number
  name: string
  category?: string
}

export function DonateListSection() {
  // Donor list - you can update this with actual donor names
  const donors: Donor[] = [
    { id: 1, name: "Anonymous Donor", category: "Platinum" },
    { id: 2, name: "Community Contributor", category: "Gold" },
    { id: 3, name: "Education Supporter", category: "Gold" },
    { id: 4, name: "Social Change Advocate", category: "Silver" },
    { id: 5, name: "Future Builder", category: "Silver" },
    { id: 6, name: "Hope Donor", category: "Silver" },
    { id: 7, name: "Impact Maker", category: "Bronze" },
    { id: 8, name: "Community Hero", category: "Bronze" },
    { id: 9, name: "Education Champion", category: "Bronze" },
    { id: 10, name: "Transformative Giver", category: "Bronze" },
    { id: 11, name: "Visionary Donor", category: "Bronze" },
    { id: 12, name: "Change Catalyst", category: "Bronze" },
  ]

  // Group donors by category
  const donorsByCategory = donors.reduce((acc, donor) => {
    const category = donor.category || "Supporter"
    if (!acc[category]) {
      acc[category] = []
    }
    acc[category].push(donor)
    return acc
  }, {} as Record<string, Donor[]>)

  const categories = Object.keys(donorsByCategory)

  return (
    <section id="donors" className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
            <Heart className="w-8 h-8 text-blue-700" aria-hidden="true" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Donors
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We are grateful to all our donors who help us make a difference. Your support enables us to continue our mission of empowering communities through education.
          </p>
        </div>

        <div className="space-y-12">
          {categories.map((category) => (
            <div key={category}>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center">
                {category} Donors
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {donorsByCategory[category].map((donor) => (
                  <Card
                    key={donor.id}
                    className="bg-white border-gray-200 hover:shadow-lg transition-shadow"
                  >
                    <CardHeader>
                      <CardTitle className="text-lg font-semibold text-gray-900">
                        {donor.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600">
                        {category} Contributor
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            Want to join our list of supporters?
          </p>
          <a
            href="#donate"
            className="inline-block bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-lg font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2"
          >
            Donate Now
          </a>
        </div>
      </div>
    </section>
  )
}

