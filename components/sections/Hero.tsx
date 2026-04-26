'use client';

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import { client, urlFor } from "@/lib/sanity";
import { latestProjectsQuery, getHeroSectionQuery } from "@/lib/queries";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function Hero() {
  const containerRef = useRef(null);
  const [projects, setProjects] = useState<any[]>([]);
  const { t } = useLanguage();
  
  useEffect(() => {
    async function fetchData() {
      try {
        const [heroData, latestData] = await Promise.all([
          client.fetch(getHeroSectionQuery),
          client.fetch(latestProjectsQuery)
        ]);

        if (heroData?.heroProjects && heroData.heroProjects.length > 0) {
          setProjects(heroData.heroProjects);
        } else if (latestData && latestData.length > 0) {
          setProjects(latestData);
        }
      } catch (error) {
        console.error("Failed to fetch projects for hero:", error);
      }
    }
    fetchData();
  }, []);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    },
  };

  const fallbackImages = [
    "/screenshots/auto.png",
    "/screenshots/dentist.png",
    "/screenshots/real-estate.png"
  ];

  return (
    <section ref={containerRef} className="relative min-h-screen flex flex-col items-center justify-start pt-32 md:pt-40 pb-32 md:pb-48 px-6 text-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-30"
        >
          <source 
            src="https://res.cloudinary.com/dlarfzczb/video/upload/v1777150827/animate_this_image_202604252258_atniql.mp4" 
            type="video/mp4" 
          />
        </video>
        <div className="absolute inset-0 bg-[#04070d]/50" />
        {/* Smooth transitions & Watermark cover */}
        <div className="absolute inset-x-0 bottom-0 h-96 bg-gradient-to-t from-[#04070d] via-[#04070d]/80 to-transparent" />
        <div className="absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-[#04070d] via-[#04070d]/40 to-transparent" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-5xl mx-auto w-full z-10 flex flex-col items-center relative"
      >
        {/* Main Logo */}
        <motion.div variants={item} className="mb-8 md:mb-12">
          <Logo className="text-[12vw] md:text-[8vw] leading-none block" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={item}
          className="font-body text-[6vw] sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.15] tracking-tight mb-6 max-w-5xl text-white"
        >
          <span className="whitespace-nowrap">{t("Профессиональный веб-дизайн для", "Professionelles Webdesign für")}</span><br />
          {t("малого и локального бизнеса", "kleine und lokale Unternehmen")}
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={item}
          className="text-white/60 text-sm md:text-base max-w-2xl mb-10 leading-relaxed opacity-80"
        >
          {t("Четкая структура, современный стиль и фокус на результат", "Klare Struktur, moderner Stil und Fokus auf Ergebnisse")}
        </motion.p>

        {/* CTA Button */}
        <motion.div variants={item} className="mb-16 md:mb-24">
          <Button href="/portfolio" variant="ghost" className="px-10 py-3.5 text-[10px] border-white/20 hover:bg-white/5 transition-all">
            {t("Смотреть портфолио", "Portfolio ansehen")}
          </Button>
        </motion.div>

        {/* Portfolio Cards Perspective */}
        <motion.div
          variants={item}
          className="relative w-full flex justify-center items-center"
        >
          <div 
            className="grid grid-cols-1 grid-rows-1 place-items-center w-full max-w-5xl mx-auto -translate-x-[2%]"
            style={{ perspective: "2000px", transformStyle: "preserve-3d" }}
          >
            {[0, 1, 2].map((idx) => {
              const project = projects[idx];
              const zIndex = 10 + idx * 10;
              
              // Spacing and perspective logic
              const translateX = (idx - 1) * 38 + "%";
              const rotateY = -20;
              const translateY = idx * 10 + "px";
              
              const imageSrc = project?.coverImage 
                ? urlFor(project.coverImage).width(1200).url() 
                : fallbackImages[idx];

              return (
                <motion.div 
                  key={idx}
                  animate={{ 
                    y: [0, -10, 0],
                  }}
                  transition={{ 
                    y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: idx * 0.5 },
                  }}
                  style={{ 
                    zIndex,
                    gridColumn: "1",
                    gridRow: "1",
                    translateX: translateX,
                    translateY: translateY,
                    rotateY: rotateY
                  }}
                  whileHover={{ 
                    scale: 1.05,
                    transition: { duration: 0.05, ease: "linear" }
                  }}
                  className="relative w-[75%] aspect-[4/3] rounded-2xl glass-card glass-shine shadow-[20px_40px_80px_rgba(0,0,0,0.6)] border-white/10 overflow-hidden group transition-shadow duration-300 hover:shadow-[0_20px_100px_rgba(33,212,237,0.3)]"
                >
                  <Link 
                    href={project?.liveUrl || (project?.slug ? `/portfolio/${project.slug}` : '#')} 
                    target={project?.liveUrl ? "_blank" : undefined}
                    className="block w-full h-full relative"
                  >
                    <Image 
                      src={imageSrc} 
                      alt={project?.title || "Portfolio Work"} 
                      fill 
                      className="object-cover object-top" 
                    />
                    <div className={`absolute inset-0 bg-gradient-to-l ${idx === 2 ? 'from-black/60' : 'from-black/40'} via-transparent to-white/10 pointer-events-none`} />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
