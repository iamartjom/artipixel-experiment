'use client';

import { useState, useEffect } from "react";
import Button from "@/components/ui/Button";
import { client } from "@/lib/sanity";
import { getSiteSettingsQuery } from "@/lib/queries";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function FooterCTA() {
  const [settings, setSettings] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { t, language } = useLanguage();

  useEffect(() => {
    async function fetchSettings() {
      try {
        const data = await client.fetch(getSiteSettingsQuery);
        setSettings(data);
      } catch (error) {
        console.error("Error fetching site settings:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchSettings();
  }, []);

  const title = language === 'RU' 
    ? (settings?.ctaTitle || "Давайте начнем ваш проект!") 
    : (settings?.ctaTitleDe || "Lassen Sie uns Ihr Projekt starten!");
    
  const subtitle = language === 'RU'
    ? (settings?.ctaSubtitle || "У вас есть идея или нужен свежий взгляд на ваш бренд? Давайте обсудим без обязательств, как мы можем воплотить ваше видение.")
    : (settings?.ctaSubtitleDe || "Haben Sie eine Idee oder brauchen Sie einen frischen Blick auf Ihre Marke? Lassen Sie uns unverbindlich besprechen, wie wir Ihre Vision umsetzen können.");

  return (
    <section className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#21d4ed]/10 pointer-events-none" />
      
      <div className="max-w-5xl mx-auto relative z-10 p-12 md:p-20 rounded-[3rem] overflow-hidden bg-[#0a0f18] border border-white/10 shadow-[0_0_100px_rgba(33,212,237,0.15)] text-center">
        {/* Glow behind */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-[300px] bg-[#21d4ed] opacity-20 blur-[150px] rounded-full pointer-events-none" />
        
        <div className="relative z-10">
          <p className="text-[#21d4ed] font-bold tracking-[0.2em] uppercase text-sm mb-6">
            {t("Хватит терять клиентов", "Hören Sie auf, Kunden zu verlieren")}
          </p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 text-white leading-tight">
            {title}
          </h2>
          <p className="text-white/60 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button href="/kontakt" className="px-12 py-5 text-lg font-bold bg-[#21d4ed] hover:bg-[#1bb8cf] text-black w-full sm:w-auto shadow-[0_0_40px_rgba(33,212,237,0.4)]">
              {t("Обсудить проект", "Projekt anfragen")}
            </Button>
            <Button href="/portfolio" variant="ghost" className="px-12 py-5 text-lg w-full sm:w-auto">
              {t("Посмотреть портфолио", "Portfolio ansehen")}
            </Button>
          </div>
          
          <p className="text-white/40 text-sm mt-8">
            {t("Отвечаю в течение 24 часов.", "Antwort innerhalb von 24 Stunden.")}
          </p>
        </div>
      </div>
    </section>
  );
}

