'use client';

import { useState, useEffect } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import FooterCTA from "@/components/sections/CTA";
import Button from "@/components/ui/Button";
import { client } from "@/lib/sanity";
import { getServicesQuery } from "@/lib/queries";
import ServiceCard from "@/components/ui/ServiceCard";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function ServicesPage() {
  const [services, setServices] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    async function fetchServices() {
      try {
        const data = await client.fetch(getServicesQuery);
        if (data) {
          setServices(data);
        }
      } catch (error) {
        console.error("Failed to fetch services:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchServices();
  }, []);

  return (
    <div className="pt-48 pb-0">
      <div className="max-w-7xl mx-auto px-6 pb-32">
        <SectionHeading
          overline={t("Экспертиза", "Expertise")}
          title={t("Сайты, которые работают на вас", "Websites, die für Sie arbeiten")}
          subtitle={t("Я не просто рисую дизайн. Я создаю мощные цифровые инструменты, цель которых — рост вашей прибыли и узнаваемости.", "Ich erstelle nicht nur Design. Ich schaffe leistungsstarke digitale Werkzeuge, deren Ziel das Wachstum Ihres Gewinns und Ihrer Markenbekanntheit ist.")}
          centered
          className="text-center md:mx-auto max-w-3xl"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          {isLoading ? (
            [1, 2, 3].map((n) => (
              <div key={n} className="h-[500px] rounded-[2rem] bg-white/5 animate-pulse border border-white/5" />
            ))
          ) : (
            services.map((service, idx) => (
              <ServiceCard key={service._id || idx} service={service} idx={idx} />
            ))
          )}
        </div>

        <div className="mt-32 p-12 md:p-16 rounded-[3rem] bg-[#0a0e16] border border-white/5 text-center max-w-4xl mx-auto relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(33,212,237,0.15),transparent_50%)] pointer-events-none" />
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              {t("Не уверены, что вам нужно?", "Nicht sicher, was Sie brauchen?")}
            </h3>
            <p className="text-white/60 text-lg mb-10 max-w-xl mx-auto">
              {t("Давайте разберёмся вместе. Напишите мне, и мы подберем оптимальный вариант под ваши цели.", "Lassen Sie es uns gemeinsam herausfinden. Schreiben Sie mir, und wir finden die beste Option für Ihre Ziele.")}
            </p>
            <Button href="/kontakt" variant="primary" className="px-10 py-4 text-base">
              {t("Написать мне", "Kontakt aufnehmen")}
            </Button>
          </div>
        </div>
      </div>
      <FooterCTA />
    </div>
  );
}

