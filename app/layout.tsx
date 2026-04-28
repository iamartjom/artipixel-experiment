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
  title: "artipixel — Professionelles Webdesign in Berlin",
  description: "Ich erstelle moderne Websites für kleine Unternehmen im DACH-Raum. Professionelles Webdesign in Berlin. / Создаю современные сайты для малого бизнеса.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${unbounded.variable} ${onest.variable} ${outfit.variable}`}>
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
