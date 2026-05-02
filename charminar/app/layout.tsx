import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/effects/ScrollProgress";
import BackToTop from "@/components/effects/BackToTop";
import PageTransition from "@/components/effects/PageTransition";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.charminarsd.com"),
  title: {
    default: "Charminar Indian Restaurant & Catering | San Diego",
    template: "%s | Charminar Restaurant",
  },
  description:
    "Authentic Hyderabadi cuisine in San Diego. Slow-cooked biryanis, tandoor kebabs, and bold South Indian flavors crafted with heat, hospitality, and tradition.",
  keywords: [
    "Charminar restaurant",
    "Indian restaurant San Diego",
    "Hyderabadi biryani",
    "Indian catering San Diego",
    "South Indian food",
    "tandoor kebabs",
    "halal restaurant San Diego",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.charminarsd.com",
    siteName: "Charminar Indian Restaurant & Catering",
    title: "Charminar Indian Restaurant & Catering | San Diego",
    description:
      "Where Hyderabad's depth meets San Diego's appetite. Bold spice, slow warmth, and a table worth remembering.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Charminar Indian Restaurant — authentic Hyderabadi cuisine in San Diego",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Charminar Indian Restaurant & Catering | San Diego",
    description:
      "Authentic Hyderabadi cuisine crafted with heat, hospitality, and tradition.",
  },
  robots: { index: true, follow: true },
};

// Schema.org local business structured data
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Charminar Indian Restaurant & Catering",
  image: "https://www.charminarsd.com/og-image.jpg",
  url: "https://www.charminarsd.com",
  telephone: "+16194651000",
  address: {
    "@type": "PostalAddress",
    streetAddress: "7094 Miramar Rd, Suite 120",
    addressLocality: "San Diego",
    addressRegion: "CA",
    postalCode: "92121",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 32.89,
    longitude: -117.15,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "11:30",
      closes: "22:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Friday",
      opens: "11:30",
      closes: "22:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "11:00",
      closes: "22:30",
    },
  ],
  servesCuisine: ["Indian", "Hyderabadi", "South Indian"],
  priceRange: "$$",
  description:
    "Authentic Hyderabadi cuisine in San Diego featuring slow-cooked biryanis, tandoor kebabs, and South Indian flavors.",
  hasMap: "https://maps.google.com/?q=Charminar+Indian+Restaurant+San+Diego",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "500",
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
        {/* Google Fonts — browser loads at runtime */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,600;1,700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=DM+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Schema.org JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <ScrollProgress />
        <Navbar />
        <main className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
