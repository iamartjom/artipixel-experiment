"use client";

import { motion } from "framer-motion";

const techs = [
  "Next.js",
  "Sanity",
  "Vercel",
  "Framer",
  "Tailwind CSS",
  "TypeScript",
  "Figma",
  "React",
];

import { useLanguage } from "@/components/providers/LanguageProvider";

export default function Logos() {
  const { t } = useLanguage();
  return (
    <section className="py-20 border-y border-border overflow-hidden bg-surface/50">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <p className="text-center text-text-muted text-sm font-medium uppercase tracking-widest">
          {t("Технологии, которые я использую", "Technologien, die ich verwende")}
        </p>
      </div>

      <div className="relative flex overflow-hidden">
        <div className="flex animate-marquee-horizontal whitespace-nowrap gap-12 md:gap-24">
          {[...techs, ...techs].map((tech, idx) => (
            <span
              key={idx}
              className="text-2xl md:text-4xl font-display font-black text-muted/30 hover:text-accent transition-colors cursor-default"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
