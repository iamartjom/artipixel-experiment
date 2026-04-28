'use client';

import { useState, useEffect } from "react";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { client, urlFor } from "@/lib/sanity";
import { getSiteSettingsQuery } from "@/lib/queries";
import { PortableText } from "@portabletext/react";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function AboutMe() {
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

  const aboutTitle = language === 'RU' 
    ? (settings?.aboutTitle || "Больше, чем просто дизайн. Фокус на бизнес.") 
    : (settings?.aboutTitleDe || "Mehr als nur Design. Fokus auf Business.");
    
  const aboutBio = language === 'RU' ? settings?.aboutBio : settings?.aboutBioDe;

  return (
    <section className="py-32 px-6 max-w-7xl mx-auto relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Left: Image */}
        <div className="relative">
          <div className="absolute -inset-10 bg-[#21d4ed]/10 blur-[100px] rounded-full opacity-40 pointer-events-none" />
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
          <div className="absolute bottom-20 -left-4 z-20 bg-surface backdrop-blur-md border border-border-custom px-6 py-3 rounded-2xl shadow-2xl hidden md:block">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#21d4ed] animate-pulse" />
              <p className="text-primary font-bold tracking-wide text-sm">
                {t("Доступен для проектов", "Verfügbar für Projekte")}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Bio */}
        <div className="flex flex-col">
          <SectionHeading
            overline={t("Кто я", "Über mich")}
            title={aboutTitle}
            className="mb-8"
          />
          
          <div className="space-y-6 text-muted text-xl leading-relaxed" style={{ textWrap: 'balance' }}>
            {aboutBio ? (
              <div className="prose dark:prose-invert prose-lg max-w-none text-muted">
                <PortableText value={aboutBio} />
              </div>
            ) : (
              <>
                <p>
                  {t(
                    "Я — независимый веб-дизайнер и разработчик. Моя миссия: избавить вас от головной боли при создании сайта и сделать так, чтобы он приносил прибыль.",
                    "Ich bin ein unabhängiger Webdesigner und Entwickler. Meine Mission: Ihnen das Kopfzerbrechen bei der Erstellung einer Website zu ersparen und sicherzustellen, dass sie Gewinn bringt."
                  )}
                </p>
                <p>
                  {t(
                    "В отличие от больших агентств, где вы общаетесь с менеджером, который передает задачи дальше, здесь вы работаете напрямую со мной. Это означает 100% погружение в ваш проект, отсутствие испорченного телефона и высочайшее качество на каждом этапе.",
                    "Im Gegensatz zu großen Agenturen, in denen Sie mit einem Manager kommunizieren, der Aufgaben weitergibt, arbeiten Sie hier direkt mit mir zusammen. Das bedeutet 100 % Eintauchen in Ihr Projekt, kein Stille-Post-Prinzip und höchste Qualität in jeder Phase."
                  )}
                </p>
                <p>
                  {t(
                    "Я объединяю премиальный визуальный стиль с передовыми технологиями (React, Next.js), создавая цифровой опыт, который выделяет вас среди конкурентов и конвертирует посетителей в лояльных клиентов.",
                    "Ich kombiniere erstklassigen visuellen Stil mit modernsten Technologien (React, Next.js) und schaffe digitale Erlebnisse, die Sie von der Konkurrenz abheben und Besucher in treue Kunden verwandeln."
                  )}
                </p>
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

          <div className="mt-12 flex flex-wrap gap-6">
            <Button href="/kontakt" variant="primary" className="px-8 py-4">
              {t("Обсудить проект", "Projekt anfragen")}
            </Button>
            <div className="flex items-center gap-4 px-6 py-4 rounded-full border border-border-custom bg-surface-2">
              <span className="text-2xl font-bold text-primary">5+</span>
              <span className="text-sm text-muted leading-tight">
                {t("лет", "Jahre")}<br/>{t("опыта", "Erfahrung")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

