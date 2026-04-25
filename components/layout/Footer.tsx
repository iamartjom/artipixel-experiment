'use client';

import Link from "next/link";
import { Instagram, Linkedin } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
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
            <Link href="/" className="text-muted hover:text-white transition-colors">Главная</Link>
            <Link href="/uslugi" className="text-muted hover:text-white transition-colors">Услуги</Link>
            <Link href="/portfolio" className="text-muted hover:text-white transition-colors">Портфолио</Link>
            <Link href="/obo-mne" className="text-muted hover:text-white transition-colors">Обо мне</Link>
            <Link href="/kontakt" className="text-muted hover:text-white transition-colors">Контакт</Link>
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
            © 2025 artipixel · Артём Потапов
          </div>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-white">Impressum</Link>
            <Link href="#" className="hover:text-white">Datenschutz</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
