"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav 
      className="w-full border-b bg-white sticky top-0 z-50 shadow-sm"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        <Link 
          href="/" 
          className="text-xl font-bold text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2 rounded"
          aria-label="Mauli Seva Foundation Home"
        >
          Mauli Seva Foundation
        </Link>
        <div className="hidden md:flex gap-4 items-center">
          <Link
            href="/"
            className="text-sm font-medium text-gray-900 hover:text-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2 rounded px-2 py-1"
            aria-current="page"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="text-sm font-medium text-gray-900 hover:text-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2 rounded px-2 py-1"
          >
            About Us
          </Link>
          <Link
            href="/#core-pillars"
            className="text-sm font-medium text-gray-900 hover:text-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2 rounded px-2 py-1"
          >
            Programs
          </Link>
          <Link
            href="/gallery"
            className="text-sm font-medium text-gray-900 hover:text-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2 rounded px-2 py-1"
          >
            Gallery
          </Link>
          <Link
            href="/#governance"
            className="text-sm font-medium text-gray-900 hover:text-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2 rounded px-2 py-1"
          >
            Transparency
          </Link>
          <Link
            href="/#contact"
            className="text-sm font-medium text-gray-900 hover:text-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2 rounded px-2 py-1"
          >
            Contact
          </Link>
          <Link href="/#donate">
            <Button
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 text-sm font-semibold shadow-md focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2"
              aria-label="Donate to Mauli Seva Foundation"
            >
              <Heart className="w-4 h-4 mr-1 inline" aria-hidden="true" />
              Donate
            </Button>
          </Link>
        </div>
        <button
          className="md:hidden text-gray-900 p-2 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2 rounded"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </div>
      {isOpen && (
        <div 
          id="mobile-menu"
          className="md:hidden border-t bg-white"
          role="menu"
        >
          <div className="flex flex-col px-4 py-4 gap-3">
            <Link
              href="/"
              className="text-sm font-medium text-gray-900 hover:text-blue-700 transition-colors py-2 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2 rounded px-2"
              onClick={() => setIsOpen(false)}
              role="menuitem"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium text-gray-900 hover:text-blue-700 transition-colors py-2 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2 rounded px-2"
              onClick={() => setIsOpen(false)}
              role="menuitem"
            >
              About Us
            </Link>
            <Link
              href="/#core-pillars"
              className="text-sm font-medium text-gray-900 hover:text-blue-700 transition-colors py-2 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2 rounded px-2"
              onClick={() => setIsOpen(false)}
              role="menuitem"
            >
              Programs
            </Link>
            <Link
              href="/gallery"
              className="text-sm font-medium text-gray-900 hover:text-blue-700 transition-colors py-2 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2 rounded px-2"
              onClick={() => setIsOpen(false)}
              role="menuitem"
            >
              Gallery
            </Link>
            <Link
              href="/#governance"
              className="text-sm font-medium text-gray-900 hover:text-blue-700 transition-colors py-2 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2 rounded px-2"
              onClick={() => setIsOpen(false)}
              role="menuitem"
            >
              Transparency
            </Link>
            <Link
              href="/#contact"
              className="text-sm font-medium text-gray-900 hover:text-blue-700 transition-colors py-2 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2 rounded px-2"
              onClick={() => setIsOpen(false)}
              role="menuitem"
            >
              Contact
            </Link>
            <Link 
              href="/#donate"
              className="text-sm font-medium text-white bg-red-600 hover:bg-red-700 px-4 py-3 rounded-md transition-colors text-center focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2"
              onClick={() => setIsOpen(false)}
              role="menuitem"
            >
              <Heart className="w-4 h-4 mr-1 inline" aria-hidden="true" />
              Donate Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}


