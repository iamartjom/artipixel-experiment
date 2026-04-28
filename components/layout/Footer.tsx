'use client';

import Link from "next/link";
import { Instagram, Linkedin } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function Footer() {
  const pathname = usePathname();
  const { t } = useLanguage();
  if (pathname.startsWith('/studio')) return null;

  return (
    <footer className="border-t border-white/5 bg-transparent py-12 px-6 relative overflow-hidden">
      <div className="absolute inset-0 backdrop-blur-md -z-10" />
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <Link href="/" className="text-2xl">
            <Logo />
          </Link>
          
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            <Link href="/" className="text-muted hover:text-primary transition-colors">
              {t("Главная", "Startseite")}
            </Link>
            <Link href="/leistungen" className="text-muted hover:text-primary transition-colors">
              {t("Услуги", "Leistungen")}
            </Link>
            <Link href="/portfolio" className="text-muted hover:text-primary transition-colors">
              {t("Портфолио", "Portfolio")}
            </Link>
            <Link href="/ueber-mich" className="text-muted hover:text-primary transition-colors">
              {t("Обо мне", "Über mich")}
            </Link>
            <Link href="/kontakt" className="text-muted hover:text-primary transition-colors">
              {t("Контакт", "Kontakt")}
            </Link>
          </div>

          <div className="flex gap-4">
            {/* TODO: Add real social links */}
            <Link href="#" className="p-2 border border-border-custom rounded-full text-muted hover:text-accent hover:border-accent transition-all">
              <Instagram size={20} />
            </Link>
            <Link href="#" className="p-2 border border-border-custom rounded-full text-muted hover:text-accent hover:border-accent transition-all">
              <Linkedin size={20} />
            </Link>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center border-t border-border-custom pt-8 gap-4 text-xs font-medium uppercase tracking-widest text-muted">
          <div>
            © {new Date().getFullYear()} artipixel · {t("Артём Потапов", "Artjom Potapov")}
          </div>
          <div className="flex gap-8">
            <Link href="/impressum" className="hover:text-primary transition-colors">Impressum</Link>
            <Link href="/datenschutz" className="hover:text-primary transition-colors">Datenschutz</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
