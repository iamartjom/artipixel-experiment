'use client';

import { useState, useEffect } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { Rocket, ShieldCheck, Cpu, LineChart, Zap, Award } from "lucide-react";
import { client } from "@/lib/sanity";
import { getUSPsQuery } from "@/lib/queries";
import { useLanguage } from "@/components/providers/LanguageProvider";

const defaultBenefits = [
  {
    title: "Фокус на конверсии",
    titleDe: "Fokus auf Konversion",
    description: "Сайт — это не просто визитка, это ваш лучший менеджер по продажам. Каждый элемент дизайна направлен на то, чтобы превращать посетителей в клиентов.",
    descriptionDe: "Eine Website ist nicht nur eine Visitenkarte, sie ist Ihr bester Verkaufsmanager. Jedes Designelement zielt darauf ab, Besucher in Kunden zu verwandeln."
  },
  {
    title: "Высокая скорость",
    titleDe: "Hohe Geschwindigkeit",
    description: "Медленные сайты теряют 50% пользователей. Я использую Next.js и современные технологии, чтобы ваш сайт загружался за доли секунды.",
    descriptionDe: "Langsame Websites verlieren 50% der Nutzer. Ich verwende Next.js und moderne Technologien, damit Ihre Website in Sekundenbruchteilen lädt."
  },
  {
    title: "Удобное управление",
    titleDe: "Einfache Verwaltung",
    description: "Встроенная CMS-система (Sanity) позволяет вам самостоятельно менять тексты и фото за пару кликов, без помощи программиста.",
    descriptionDe: "Das integrierte CMS (Sanity) ermöglicht es Ihnen, Texte und Fotos mit wenigen Klicks selbst zu ändern, ohne die Hilfe eines Programmierers."
  },
  {
    title: "Прозрачность и гарантии",
    titleDe: "Transparenz und Garantien",
    description: "Фиксированная цена, четкие дедлайны и поэтапная оплата. Никаких скрытых платежей или неприятных сюрпризов в конце проекта.",
    descriptionDe: "Festpreis, klare Deadlines und schrittweise Bezahlung. Keine versteckten Gebühren oder unangenehmen Überraschungen am Ende des Projekts."
  }
];

const getIcon = (idx: number) => {
  const icons = [LineChart, Rocket, Cpu, ShieldCheck, Zap, Award];
  return icons[idx % icons.length];
};

export default function USP() {
  const [benefits, setBenefits] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { t, language } = useLanguage();

  useEffect(() => {
    async function fetchUsps() {
      try {
        const data = await client.fetch(getUSPsQuery);
        if (data && data.length > 0) {
          setBenefits(data);
        } else {
          setBenefits(defaultBenefits);
        }
      } catch (error) {
        console.error("Error fetching USPs:", error);
        setBenefits(defaultBenefits);
      } finally {
        setIsLoading(false);
      }
    }
    fetchUsps();
  }, []);

  return (
    <section className="py-32 px-6 max-w-7xl mx-auto relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-full bg-[#21d4ed]/5 blur-[120px] rounded-full pointer-events-none" />
      
      <SectionHeading
        overline={t("Почему выбирают меня", "Warum ich")}
        title={t("Дизайн, который окупает инвестиции", "Design, das sich auszahlt")}
        subtitle={t("Я не использую шаблоны. Каждое решение основано на анализе вашего бизнеса и поведения пользователей.", "Ich verwende keine Vorlagen. Jede Entscheidung basiert auf der Analyse Ihres Unternehmens und des Nutzerverhaltens.")}
        centered
        className="text-center md:mx-auto max-w-3xl"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-20 relative z-10">
        {isLoading ? (
          [1, 2, 3, 4].map((n) => (
            <div key={n} className="h-64 rounded-[2rem] bg-white/5 animate-pulse border border-white/5" />
          ))
        ) : (
          benefits.map((benefit, idx) => {
            const Icon = getIcon(idx);
            const title = language === 'RU' ? benefit.title : (benefit.titleDe || benefit.title);
            const description = language === 'RU' ? benefit.description : (benefit.descriptionDe || benefit.description);

            return (
              <div 
                key={benefit._id || idx} 
                className="group relative p-10 rounded-[2rem] bg-surface/80 backdrop-blur-xl border border-border-custom hover:border-accent/30 transition-all duration-500 overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-20 transition-opacity duration-500 transform group-hover:scale-110 group-hover:rotate-12">
                  <Icon size={120} strokeWidth={1} />
                </div>
                
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-surface-2 border border-border-custom flex items-center justify-center text-accent mb-8 shadow-lg">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-2xl font-bold font-logo mb-4 text-primary">{title}</h3>
                  <p className="text-muted leading-relaxed text-lg">{description}</p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}

