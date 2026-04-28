'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import { useLanguage } from "@/components/providers/LanguageProvider";
import ThemeToggle from "@/components/ui/ThemeToggle";

const navLinks = [
  { name: "Leistungen", nameRu: "Услуги", href: "/leistungen" },
  { name: "Portfolio", nameRu: "Портфолио", href: "/portfolio" },
  { name: "Über mich", nameRu: "Обо мне", href: "/ueber-mich" },
  { name: "Kontakt", nameRu: "Контакт", href: "/kontakt" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (pathname.startsWith('/studio')) return null;

  return (
    <nav className="fixed top-8 w-full z-50 px-6 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass-pill px-8 py-4 pointer-events-auto">
        <Link href="/" className="text-lg">
          <Logo />
        </Link>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[11px] font-bold uppercase tracking-widest transition-colors hover:text-accent ${pathname === link.href ? "text-accent" : "text-primary"
                }`}
            >
              {t(link.nameRu, link.name)}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-6">
          <div className="flex bg-white/5 rounded-full p-1 border border-white/10">
            <button
              onClick={() => setLanguage('DE')}
              className={`px-3 py-1 rounded-full text-[10px] font-black transition-all ${language === 'DE' ? 'bg-accent text-black' : 'text-muted hover:text-primary'
                }`}
            >
              DE
            </button>
            <button
              onClick={() => setLanguage('RU')}
              className={`px-3 py-1 rounded-full text-[10px] font-black transition-all ${language === 'RU' ? 'bg-accent text-black' : 'text-muted hover:text-primary'
                }`}
            >
              RU
            </button>
          </div>
          
          <ThemeToggle />
          
          <Button
            href="/kontakt"
            variant="primary"
            size="sm"
            className="text-[10px]"
          >
            {t("Обсудить проект", "Projekt anfragen")}
          </Button>
        </div>

        <button
          className="md:hidden text-primary p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-bg z-[60] flex flex-col items-center justify-center gap-8 md:hidden pointer-events-auto"
          >
            <button
              className="absolute top-8 right-8 p-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X size={32} />
            </button>
            
            <div className="flex bg-white/5 rounded-full p-1 border border-white/10 mb-8 scale-150">
              <button
                onClick={() => setLanguage('DE')}
                className={`px-4 py-1 rounded-full text-[10px] font-black transition-all ${language === 'DE' ? 'bg-accent text-black' : 'text-muted hover:text-primary'
                  }`}
              >
                DE
              </button>
              <button
                onClick={() => setLanguage('RU')}
                className={`px-4 py-1 rounded-full text-[10px] font-black transition-all ${language === 'RU' ? 'bg-accent text-black' : 'text-muted hover:text-primary'
                  }`}
              >
                RU
              </button>
            </div>

            <div className="mb-8">
              <ThemeToggle />
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-4xl font-display font-black tracking-tighter ${pathname === link.href ? "text-accent" : "text-primary"
                  }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t(link.nameRu, link.name)}
              </Link>
            ))}
            <Link
              href="/kontakt"
              className="mt-4 bg-accent text-black px-10 py-4 rounded-full text-lg font-black uppercase tracking-widest"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {t("Обсудить проект", "Projekt anfragen")}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
