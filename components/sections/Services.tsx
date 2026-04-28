"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import { Laptop, Palette, ShieldCheck } from "lucide-react";
import Link from "next/link";

const services = [
  {
    title: "Сайты для бизнеса",
    description: "Разработка современных сайтов на Next.js. Быстрая загрузка, SEO-оптимизация и адаптивность под все устройства.",
    icon: Laptop,
    href: "/leistungen",
  },
  {
    title: "Логотип и стиль",
    description: "Создание уникального визуального образа вашего бренда. Логотипы, шрифты и цвета, которые запоминаются.",
    icon: Palette,
    href: "/leistungen",
  },
  {
    title: "Поддержка и шаблоны",
    description: "Помощь в ведении сайта, создание шаблонов для соцсетей и печатных материалов для вашего бизнеса.",
    icon: ShieldCheck,
    href: "/leistungen",
  },
];

export default function Services() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto" id="services">
      <SectionHeading
        overline="Чем я могу помочь"
        title="Услуги для вашего роста"
        subtitle="Я предлагаю комплексные решения для малого бизнеса, чтобы вы могли выделиться на фоне конкурентов."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((service, idx) => (
          <div
            key={idx}
            className="group p-8 rounded-3xl bg-surface border border-border hover:border-accent transition-all duration-300 flex flex-col items-start"
          >
            <div className="w-14 h-14 rounded-2xl bg-surface-2 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-accent/10 group-hover:text-accent transition-all duration-300">
              <service.icon size={28} />
            </div>
            <h3 className="text-xl font-bold mb-4 group-hover:text-accent transition-colors">
              {service.title}
            </h3>
            <p className="text-text-muted mb-8 line-clamp-3">
              {service.description}
            </p>
            <Link
              href={service.href}
              className="mt-auto text-sm font-bold flex items-center gap-2 group-hover:gap-3 transition-all"
            >
              Подробнее <span>→</span>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
