import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mauli Seva Foundation - Empowering Generations Through Education",
  description: "A registered Section 8 Non-Profit Company dedicated to promoting education, innovation, and social service. Building world-class educational institutions and fostering scientific research in Maharashtra and beyond. 100% transparent donations with no dividends policy.",
  keywords: ["NGO", "non-profit", "education", "Maharashtra", "Section 8 company", "charity", "donation", "social service", "educational institutions", "research"],
  authors: [{ name: "Mauli Seva Foundation" }],
  creator: "Mauli Seva Foundation",
  publisher: "Mauli Seva Foundation",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://maulisevafoundation.org",
    title: "Mauli Seva Foundation - Empowering Through Education",
    description: "A registered Section 8 Non-Profit Company dedicated to education, innovation, and social service in Maharashtra, India.",
    siteName: "Mauli Seva Foundation",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mauli Seva Foundation",
    description: "Empowering generations through education, innovation, and social service.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Add verification codes when available
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Schema.org markup for NGO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "NGO",
              "name": "Mauli Seva Foundation",
              "legalName": "Mauli Seva Foundation",
              "url": "https://maulisevafoundation.org",
              "logo": "https://maulisevafoundation.org/logo.png",
              "description": "A registered Section 8 Non-Profit Company dedicated to promoting education, innovation, and social service.",
              "address": {
                "@type": "PostalAddress",
                "addressRegion": "Maharashtra",
                "addressCountry": "IN"
              },
              "foundingDate": "2024",
              "nonprofitType": "Section 8 Company",
              "taxID": "Registered under Companies Act, 2013",
              "founder": [
                {
                  "@type": "Person",
                  "name": "Mr. Dnyaneshwar Suresh Borhade"
                },
                {
                  "@type": "Person",
                  "name": "Mr. Sunil Virendra Kapoor"
                }
              ]
            })
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Skip to main content link for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-blue-700 focus:text-white focus:rounded-md focus:shadow-lg"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
