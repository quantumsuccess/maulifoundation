"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export function ArticlesSection() {
  const articles = [
    {
      date: "October 17, 2024",
      title: "Empowering Education",
      content: "Discover how we're transforming lives through comprehensive educational programs.",
      image: "/images/ngo06.jpeg",
    },
    {
      date: "September 5, 2024",
      title: "Community Impact",
      content:
        "Learn about our ongoing initiatives that are making a real difference in communities across Maharashtra.",
      image: "/images/ngo07.jpeg",
    },
    {
      date: "June 21, 2024",
      title: "Building Futures",
      content: "Explore our infrastructure projects and student welfare programs that create lasting change.",
      image: "/images/ngo08.jpeg",
    },
  ]

  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Explore Our Articles
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {articles.map((article, index) => (
            <Card
              key={index}
              className="bg-white border-gray-200 hover:shadow-lg transition-shadow overflow-hidden"
            >
              <div className="relative h-48 w-full">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <CardHeader>
                <p className="text-sm text-gray-500 mb-2">{article.date}</p>
                <CardTitle className="text-xl">{article.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">{article.content}</p>
                <Link
                  href="#"
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  Read More...
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex justify-end">
          <Button variant="outline" className="text-gray-600">
            Read More
          </Button>
        </div>
      </div>
    </section>
  )
}


