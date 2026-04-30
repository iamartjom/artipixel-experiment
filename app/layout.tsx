import type { Metadata } from "next";
import { Unbounded, Onest, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScrolling from "@/components/providers/SmoothScrolling";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import CookieBanner from "@/components/ui/CookieBanner";

const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "700", "900"],
  variable: "--font-display",
});

const onest = Onest({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["700", "900"],
  variable: "--font-logo",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://artipixel-ru.vercel.app"),
  title: {
    default: "artipixel",
    template: "%s | artipixel",
  },
  description: "Webdesign für kleine und lokale Unternehmen im DACH-Raum. Moderne Websites mit klarer Struktur, schneller Ladezeit und Fokus auf Ergebnisse. Artjom Potapow, Berlin.",
  keywords: ["Webdesign Berlin", "Website erstellen Berlin", "Webdesigner Berlin", "Framer Webdesign", "Website für kleine Unternehmen", "Webdesign DACH", "lokales Webdesign", "professionelle Website"],
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: "https://artipixel-ru.vercel.app",
    siteName: "artipixel",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
  alternates: {
    canonical: "https://artipixel-ru.vercel.app",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://artipixel-ru.vercel.app/#business",
      "name": "artipixel",
      "url": "https://artipixel-ru.vercel.app",
      "telephone": "",
      "email": "",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Berlin",
        "addressCountry": "DE"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 52.52,
        "longitude": 13.405
      },
      "areaServed": ["Germany", "Austria", "Switzerland"],
      "founder": {
        "@type": "Person",
        "name": "Artjom Potapow",
        "jobTitle": "Webdesigner & Entwickler"
      },
      "sameAs": [],
      "priceRange": "€€"
    },
    {
      "@type": "WebSite",
      "@id": "https://artipixel-ru.vercel.app/#website",
      "url": "https://artipixel-ru.vercel.app",
      "name": "artipixel",
      "inLanguage": ["de", "ru"]
    },
    {
      "@type": "ProfessionalService",
      "name": "Webdesign & Webentwicklung",
      "serviceType": "Webdesign",
      "areaServed": "DACH"
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${unbounded.variable} ${onest.variable} ${outfit.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <LanguageProvider>
            <SmoothScrolling>
              <Navbar />
              {children}
              <Footer />
              <CookieBanner />
            </SmoothScrolling>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
