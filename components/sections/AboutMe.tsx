'use client';

import { useState, useEffect } from "react";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { client, urlFor } from "@/lib/sanity";
import { getSiteSettingsQuery } from "@/lib/queries";
import { PortableText } from "@portabletext/react";

export default function AboutMe() {
  const [settings, setSettings] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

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

  const defaultImage = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800";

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
          <div className="absolute bottom-20 -left-4 z-20 bg-[#0a0f18]/80 backdrop-blur-md border border-white/10 px-6 py-3 rounded-2xl shadow-2xl hidden md:block">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#21d4ed] animate-pulse" />
              <p className="text-white font-bold tracking-wide text-sm">
                Доступен для проектов
              </p>
            </div>
          </div>
        </div>

        {/* Right: Bio */}
        <div className="flex flex-col">
          <SectionHeading
            overline="Кто я"
            title={settings?.aboutTitle || "Больше, чем просто дизайн. Фокус на бизнес."}
            className="mb-8"
          />
          
          <div className="space-y-6 text-white/60 text-xl leading-relaxed" style={{ textWrap: 'balance' }}>
            {settings?.aboutBio ? (
              <div className="prose prose-invert prose-lg max-w-none">
                <PortableText value={settings.aboutBio} />
              </div>
            ) : (
              <>
                <p>
                  Я — независимый веб-дизайнер и разработчик. Моя миссия: избавить вас от головной боли при создании сайта и сделать так, чтобы он <strong className="text-white font-medium">приносил прибыль</strong>.
                </p>
                <p>
                  В отличие от больших агентств, где вы общаетесь с менеджером, который передает задачи дальше, здесь вы работаете напрямую со мной. Это означает 100% погружение в ваш проект, отсутствие испорченного телефона и высочайшее качество на каждом этапе.
                </p>
                <p>
                  Я объединяю премиальный визуальный стиль с передовыми технологиями (React, Next.js), создавая цифровой опыт, который выделяет вас среди конкурентов и конвертирует посетителей в лояльных клиентов.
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
              Обсудить проект
            </Button>
            <div className="flex items-center gap-4 px-6 py-4 rounded-full border border-white/10 bg-white/5">
              <span className="text-2xl font-bold text-white">5+</span>
              <span className="text-sm text-white/50 leading-tight">лет<br/>опыта</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

