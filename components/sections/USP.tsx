'use client';

import { useState, useEffect } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { Rocket, ShieldCheck, Cpu, LineChart, Zap, Award } from "lucide-react";
import { client } from "@/lib/sanity";
import { getUSPsQuery } from "@/lib/queries";

const defaultBenefits = [
  {
    title: "Фокус на конверсии",
    description: "Сайт — это не просто визитка, это ваш лучший менеджер по продажам. Каждый элемент дизайна направлен на то, чтобы превращать посетителей в клиентов."
  },
  {
    title: "Высокая скорость",
    description: "Медленные сайты теряют 50% пользователей. Я использую Next.js и современные технологии, чтобы ваш сайт загружался за доли секунды."
  },
  {
    title: "Удобное управление",
    description: "Встроенная CMS-система (Sanity) позволяет вам самостоятельно менять тексты и фото за пару кликов, без помощи программиста."
  },
  {
    title: "Прозрачность и гарантии",
    description: "Фиксированная цена, четкие дедлайны и поэтапная оплата. Никаких скрытых платежей или неприятных сюрпризов в конце проекта."
  }
];

const getIcon = (idx: number) => {
  const icons = [LineChart, Rocket, Cpu, ShieldCheck, Zap, Award];
  return icons[idx % icons.length];
};

export default function USP() {
  const [benefits, setBenefits] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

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
        overline="Почему выбирают меня"
        title="Дизайн, который окупает инвестиции"
        subtitle="Я не использую шаблоны. Каждое решение основано на анализе вашего бизнеса и поведения пользователей."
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
            return (
              <div 
                key={benefit._id || idx} 
                className="group relative p-10 rounded-[2rem] bg-[#0a0f18]/80 backdrop-blur-xl border border-white/5 hover:border-[#21d4ed]/30 transition-all duration-500 overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-20 transition-opacity duration-500 transform group-hover:scale-110 group-hover:rotate-12">
                  <Icon size={120} strokeWidth={1} />
                </div>
                
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-[#121a28] border border-white/10 flex items-center justify-center text-[#21d4ed] mb-8 shadow-lg">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-white">{benefit.title}</h3>
                  <p className="text-white/60 leading-relaxed text-lg">{benefit.description}</p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}

