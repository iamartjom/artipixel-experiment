'use client';

import { useState, useEffect } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import FooterCTA from "@/components/sections/CTA";
import Image from "next/image";
import { client, urlFor } from "@/lib/sanity";
import { getSiteSettingsQuery, getUSPsQuery } from "@/lib/queries";
import { PortableText } from "@portabletext/react";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function AboutPage() {
  const [settings, setSettings] = useState<any>(null);
  const [usps, setUsps] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { t, language } = useLanguage();

  useEffect(() => {
    async function fetchData() {
      try {
        const [settingsData, uspsData] = await Promise.all([
          client.fetch(getSiteSettingsQuery),
          client.fetch(getUSPsQuery)
        ]);
        setSettings(settingsData);
        setUsps(uspsData);
      } catch (error) {
        console.error("Failed to fetch about data:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, []);

  const aboutTitle = language === 'RU' ? settings?.aboutTitle : (settings?.aboutTitleDe || settings?.aboutTitle);
  const aboutBio = language === 'RU' ? settings?.aboutBio : (settings?.aboutBioDe || settings?.aboutBio);

  return (
    <main className="pt-48 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 items-center mb-32">
          <div className="relative">
            <div className="absolute -inset-10 bg-[#21d4ed]/10 blur-[100px] rounded-full opacity-40 pointer-events-none" />
            {isLoading ? (
              <div className="w-full h-full aspect-[3/4] rounded-[3rem] bg-white/5 animate-pulse border border-white/10" />
            ) : (
              <>
                <Image
                  src="/artjom%20png.avif"
                  alt="Artjom - Web Designer & Developer"
                  width={800}
                  height={1000}
                  className="w-full h-auto relative z-10"
                  style={{
                    maskImage: "linear-gradient(to bottom, black 85%, transparent 100%)",
                    WebkitMaskImage: "linear-gradient(to bottom, black 85%, transparent 100%)",
                  }}
                  priority
                />
                {/* Status Indicator */}
                <div className="absolute bottom-20 -left-4 z-20 bg-[#0a0f18]/80 backdrop-blur-md border border-white/10 px-6 py-3 rounded-2xl shadow-2xl hidden md:block">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#21d4ed] animate-pulse" />
                    <p className="text-white font-bold tracking-wide text-sm">
                      {language === 'RU' 
                        ? (settings?.location || "Берлин") 
                        : (settings?.locationDe || (settings?.location === "Берлин" ? "Berlin" : settings?.location) || "Berlin")}
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="flex flex-col">
            <SectionHeading
              overline={t("Веб-дизайнер", "Webdesigner")}
              title={aboutTitle || t("Привет, я Артём", "Hallo, ich bin Artjom")}
              className="mb-0"
            />
            <div className="space-y-6 text-white/60 text-lg leading-relaxed" style={{ textWrap: 'balance' }}>
              {isLoading ? (
                <div className="space-y-4">
                  <div className="h-4 w-full bg-white/5 animate-pulse rounded" />
                  <div className="h-4 w-5/6 bg-white/5 animate-pulse rounded" />
                  <div className="h-4 w-4/6 bg-white/5 animate-pulse rounded" />
                </div>
              ) : aboutBio ? (
                <div className="prose prose-invert prose-lg max-w-none">
                  <PortableText value={aboutBio} />
                </div>
              ) : (
                <>
                  <p>{t("Я — веб-дизайнер из Берлина. Создаю сайты и фирменный стиль для малого бизнеса в Германии, Австрии и Швейцарии.", "Ich bin ein Webdesigner aus Berlin. Ich erstelle Websites und Corporate Identity für kleine Unternehmen in Deutschland, Österreich und der Schweiz.")}</p>
                  <p>{t("Работаю напрямую с владельцами бизнеса — без лишних посредников и бюрократии. Каждый проект получает моё полное внимание: от первого разговора до запуска.", "Ich arbeite direkt mit den Geschäftsinhabern zusammen – ohne unnötige Zwischenhändler und Bürokratie. Jedes Projekt erhält meine volle Aufmerksamkeit: vom ersten Gespräch bis zum Launch.")}</p>
                  <p>{t("Специализируюсь на отраслях, где доверие решает всё: медицина, право, ремесло, красота.", "Ich spezialisiere mich auf Branchen, in denen Vertrauen alles entscheidet: Medizin, Recht, Handwerk, Schönheit.")}</p>
                </>
              )}
            </div>

            <div className="mt-10 mb-8">
              <Image
                src="/signature artjom.avif"
                alt="Artjom Potapov Signature"
                width={300}
                height={120}
                className="w-64 h-auto opacity-80"
              />
            </div>

            {(settings?.skills || isLoading) && (
              <div className="pt-8 border-t border-white/5">
                <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 mb-6">{t("Стек:", "Stack:")}</h4>
                <div className="flex flex-wrap gap-3">
                  {isLoading ? (
                    [1, 2, 3, 4, 5].map(n => (
                      <div key={n} className="h-10 w-24 bg-white/5 animate-pulse rounded-full" />
                    ))
                  ) : (
                    (language === 'RU' ? settings.skills : (settings.skillsDe || settings.skills)).map((skill: string) => (
                      <span key={skill} className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-full text-sm font-bold text-white hover:border-[#21d4ed]/50 hover:bg-[#21d4ed]/5 transition-colors">
                        {skill === "SEO-основы" && language === 'DE' ? "SEO-Grundlagen" : skill}
                      </span>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {isLoading ? (
            [1, 2, 3].map(n => (
              <div key={n} className="h-48 rounded-[2rem] bg-white/5 animate-pulse border border-white/5" />
            ))
          ) : usps.length > 0 ? (
            usps.map((usp, idx) => {
              const title = language === 'RU' ? usp.title : (usp.titleDe || usp.title);
              const description = language === 'RU' ? usp.description : (usp.descriptionDe || usp.description);
              
              return (
                <div key={usp._id || idx} className="p-10 rounded-[2rem] bg-[#0a0e16] border border-white/5 relative overflow-hidden group hover:border-[#21d4ed]/50 transition-colors duration-500 shadow-2xl">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#21d4ed]/0 group-hover:bg-[#21d4ed]/10 blur-3xl rounded-full transition-colors duration-700 pointer-events-none" />
                  <h4 className="text-xl font-bold mb-4 text-[#21d4ed]">{title}</h4>
                  <p className="text-white/60 leading-relaxed relative z-10">{description}</p>
                </div>
              );
            })
          ) : (
            [
              {
                titleRU: "Прямой контакт",
                titleDE: "Direkter Kontakt",
                descRU: "Вы всегда общаетесь со мной, а не с менеджером. Это гарантирует быстроту решений и отсутствие «испорченного телефона».",
                descDE: "Sie kommunizieren immer mit mir, nicht mit einem Manager. Dies garantiert schnelle Entscheidungen und das Fehlen von Missverständnissen."
              },
              {
                titleRU: "Фиксированная цена",
                titleDE: "Festpreis",
                descRU: "Никаких скрытых платежей или неприятных сюрпризов в конце. Мы фиксируем стоимость в начале работы.",
                descDE: "Keine versteckten Gebühren oder unangenehmen Überraschungen am Ende. Wir legen den Preis zu Beginn der Arbeit fest."
              },
              {
                titleRU: "Опыт в DACH",
                titleDE: "Erfahrung im DACH-Raum",
                descRU: "Я понимаю местные требования (DSGVO, Impressum и др.) и специфику немецкоязычного рынка.",
                descDE: "Ich verstehe lokale Anforderungen (DSGVO, Impressum etc.) und die Besonderheiten des deutschsprachigen Marktes."
              }
            ].map((item, idx) => (
              <div key={idx} className="p-10 rounded-[2rem] bg-[#0a0e16] border border-white/5 relative overflow-hidden group hover:border-[#21d4ed]/50 transition-colors duration-500 shadow-2xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#21d4ed]/0 group-hover:bg-[#21d4ed]/10 blur-3xl rounded-full transition-colors duration-700 pointer-events-none" />
                <h4 className="text-xl font-bold mb-4 text-[#21d4ed]">{t(item.titleRU, item.titleDE)}</h4>
                <p className="text-white/60 leading-relaxed relative z-10">{t(item.descRU, item.descDE)}</p>
              </div>
            ))
          )}
        </div>
      </div>
      <FooterCTA />
    </main>
  );
}

