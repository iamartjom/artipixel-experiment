'use client';

import { useState, useEffect } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { client } from "@/lib/sanity";
import { getProcessStepsQuery } from "@/lib/queries";

const defaultSteps = [
  {
    number: "01",
    title: "Стратегия и Архитектура",
    description: "Анализируем бизнес, целевую аудиторию и конкурентов. Создаем структуру (wireframes), которая будет вести клиента к покупке.",
  },
  {
    number: "02",
    title: "Премиальный Дизайн",
    description: "Разрабатываем уникальный визуальный стиль. Без шаблонов. Добавляем интерактивность и микроанимации для WOW-эффекта.",
  },
  {
    number: "03",
    title: "Разработка (Next.js & Sanity)",
    description: "Пишем чистый, сверхбыстрый код. Настраиваем CMS Sanity, чтобы вы могли легко управлять контентом без программиста.",
  },
  {
    number: "04",
    title: "Запуск и Поддержка",
    description: "Финальное тестирование на всех устройствах, базовая SEO-настройка и деплой. Сайт готов приносить прибыль с первого дня.",
  },
];

export default function Process() {
  const [steps, setSteps] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchSteps() {
      try {
        const data = await client.fetch(getProcessStepsQuery);
        if (data && data.length > 0) {
          setSteps(data);
        } else {
          setSteps(defaultSteps);
        }
      } catch (error) {
        console.error("Error fetching process steps:", error);
        setSteps(defaultSteps);
      } finally {
        setIsLoading(false);
      }
    }
    fetchSteps();
  }, []);

  return (
    <section className="py-32 px-6 max-w-6xl mx-auto relative z-10">
      <SectionHeading
        overline="Как мы работаем"
        title="Прозрачный путь к результату"
        subtitle="Четко отлаженный процесс разработки, где вы на каждом этапе знаете, что происходит."
        centered
        className="text-center md:mx-auto max-w-3xl mb-24"
      />

      <div className="relative">
        {/* Glowing track */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#21d4ed]/0 via-[#21d4ed]/20 to-[#21d4ed]/0 -translate-x-1/2" />
        <div className="hidden md:block absolute left-1/2 top-1/4 h-1/2 w-[2px] bg-gradient-to-b from-[#21d4ed]/0 via-[#21d4ed] to-[#21d4ed]/0 -translate-x-1/2 shadow-[0_0_15px_#21d4ed]" />

        <div className="flex flex-col gap-12 md:gap-24">
          {isLoading ? (
            [1, 2, 3, 4].map((n) => (
              <div key={n} className="h-40 rounded-[2rem] bg-white/5 animate-pulse border border-white/5" />
            ))
          ) : (
            steps.map((step, idx) => (
              <div key={step._id || idx} className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-16 ${idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                
                {/* Center dot for desktop */}
                <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#0a0f18] border-2 border-[#21d4ed] items-center justify-center shadow-[0_0_20px_rgba(33,212,237,0.5)] z-10">
                  <div className="w-2 h-2 rounded-full bg-[#21d4ed]" />
                </div>

                {/* Number */}
                <div className={`w-full md:w-1/2 flex ${idx % 2 === 0 ? "md:justify-end" : "md:justify-start"}`}>
                  <span className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white/10 to-transparent">
                    {step.number}
                  </span>
                </div>

                {/* Content */}
                <div className={`w-full md:w-1/2 ${idx % 2 === 0 ? "md:text-left" : "md:text-right"}`}>
                  <div className={`p-8 rounded-[2rem] bg-[#0a0f18]/80 backdrop-blur-xl border border-white/5 hover:border-[#21d4ed]/30 transition-colors relative group overflow-hidden ${idx % 2 === 0 ? "md:ml-0" : "md:mr-0"}`}>
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#21d4ed]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <h3 className="text-2xl font-bold mb-4 text-white">{step.title}</h3>
                    <p className="text-white/60 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

