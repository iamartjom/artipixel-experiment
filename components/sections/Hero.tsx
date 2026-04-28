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

  const [layout, setLayout] = useState({ spread: 38, width: "w-[75%]", rotateY: -20, rotateZ: 0, translateYFactor: 10, isMobile: false });

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      if (w < 768) {
        // Mobile
        setLayout({ spread: 0, width: "w-[280px]", rotateY: 0, rotateZ: 0, translateYFactor: 0, isMobile: true });
      } else if (w < 1440) {
        // Laptop / Small Desktop (REVERTED TO COMPACT)
        setLayout({ spread: 15, width: "w-[60%]", rotateY: -10, rotateZ: 0, translateYFactor: 5, isMobile: false });
      } else {
        // Large Desktop
        setLayout({ spread: 38, width: "w-[75%]", rotateY: -20, rotateZ: 0, translateYFactor: 10, isMobile: false });
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const fallbackImages = [
    "/screenshots/auto.png",
    "/screenshots/dentist.png",
    "/screenshots/real-estate.png"
  ];

  // For the marquee, we double the projects to ensure a seamless loop
  const marqueeProjects = [...projects, ...projects, ...projects];

  return (
    <section ref={containerRef} className="relative min-h-screen flex flex-col items-center justify-start pt-32 md:pt-40 pb-32 md:pb-48 text-center overflow-hidden">
      {/* Video Background - Only on Desktop for Performance */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {!layout.isMobile ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/artjom%20png.avif"
            className="w-full h-full object-cover opacity-30 transition-opacity duration-1000"
          >
            <source 
              src="https://res.cloudinary.com/dlarfzczb/video/upload/v1777150827/animate_this_image_202604252258_atniql.mp4" 
              type="video/mp4" 
            />
          </video>
        ) : (
          <div 
            className="w-full h-full bg-cover bg-center opacity-20"
            style={{ backgroundImage: 'url("/artjom%20png.avif")' }}
          />
        )}
        <div className="absolute inset-0 bg-bg/50" />
      </div>
      
      {/* Butterweicher Übergang am Boden - Verdeckt Kanten und Wasserzeichen */}
      <div className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-bg via-bg/40 to-transparent pointer-events-none z-[5]" />
      <div className="absolute inset-x-0 bottom-0 h-[300px] bg-gradient-to-t from-bg to-transparent pointer-events-none z-10" />
      <div className="absolute inset-x-0 bottom-0 h-10 bg-bg pointer-events-none z-10" />
      
      {/* Rechte Seite - Verdeckt "Veo" Wasserzeichen */}
      <div className="absolute inset-y-0 right-0 w-1/3 h-full bg-gradient-to-l from-bg to-transparent pointer-events-none z-10" />


      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-7xl mx-auto w-full z-10 flex flex-col items-center relative px-6"
      >
        {/* Main Logo */}
        <motion.div variants={item} className="mb-8 md:mb-12">
          <Logo className="text-[18vw] sm:text-[15vw] md:text-[14vw] lg:text-[11vw] leading-none block whitespace-nowrap" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={item}
          className="font-logo text-[6vw] sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.15] tracking-tight mb-6 max-w-5xl text-primary"
        >
          <span className="whitespace-nowrap">{t("Профессиональный веб-дизайн для", "Professionelles Webdesign für")}</span><br />
          {t("малого и локального бизнеса", "kleine und lokale Unternehmen")}
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={item}
          className="text-muted text-sm md:text-base max-w-2xl mb-10 leading-relaxed opacity-80"
        >
          {t("Четкая структура, современный стиль und фокус на результат", "Klare Struktur, moderner Stil und Fokus auf Ergebnisse")}
        </motion.p>

        {/* CTA Button */}
        <motion.div variants={item} className="mb-16 md:mb-24">
          <Button href="/portfolio" variant="ghost" className="px-10 py-3.5 text-[10px] border-border-custom hover:bg-surface-2 transition-all">
            {t("Смотреть портфолио", "Portfolio ansehen")}
          </Button>
        </motion.div>

      </motion.div>

      {/* Portfolio Content - Full width marquee or centered fan */}
      <div className="w-full z-10 mt-12 md:mt-16 flex justify-center">
        {layout.isMobile ? (
          /* Mobile Marquee Slider - Truly Randlos (Full Width) */
          <div className="w-full overflow-hidden py-4">
            <motion.div 
              animate={{ x: ["0%", "-50%"] }}
              transition={{ 
                duration: 25, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="flex gap-6 w-max"
            >
              {marqueeProjects.map((project, idx) => {
                const imageSrc = project?.coverImage 
                  ? urlFor(project.coverImage).width(800).url() 
                  : fallbackImages[idx % 3];
                
                return (
                  <div 
                    key={`${project?._id || idx}-${idx}`}
                    className="w-[300px] aspect-[4/3] rounded-2xl glass-card overflow-hidden flex-shrink-0 relative border border-white/10 shadow-2xl"
                  >
                    <Image 
                      src={imageSrc} 
                      alt="Project" 
                      fill 
                      priority={idx === 0}
                      sizes="(max-width: 768px) 150px, 300px"
                      className="object-cover" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>
                );
              })}
            </motion.div>
          </div>
        ) : (
          /* Desktop/Laptop 3D Fan Perspective - Still centered */
          <motion.div
            variants={item}
            initial="hidden"
            animate="show"
            className="relative w-full max-w-7xl flex justify-center items-center px-6"
          >
            <div 
              className="grid grid-cols-1 grid-rows-1 place-items-center w-full max-w-7xl mx-auto -translate-x-[2%]"
              style={{ perspective: "2000px", transformStyle: "preserve-3d" }}
            >
              {[0, 1, 2].map((idx) => {
                const project = projects[idx];
                const zIndex = 10 + idx * 10;
                
                // Spacing and perspective logic
                const translateX = (idx - 1) * layout.spread + "%";
                const rotateY = layout.rotateY;
                const translateY = idx * layout.translateYFactor + "px";
                
                const imageSrc = project?.coverImage 
                  ? urlFor(project.coverImage).width(800).auto('format').url() 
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
                      rotateY: rotateY,
                    }}
                    whileHover={{ 
                      scale: 1.05,
                      transition: { duration: 0.2, ease: "easeOut" }
                    }}
                    className={`relative ${layout.width} aspect-[4/3] rounded-2xl glass-card glass-shine shadow-[20px_40px_80px_rgba(0,0,0,0.6)] border-border-custom overflow-hidden group transition-shadow duration-300 hover:shadow-[0_20px_100px_rgba(33,212,237,0.3)]`}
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
                        priority={true}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover object-top" 
                      />
                      <div className={`absolute inset-0 bg-gradient-to-l ${idx === 2 ? 'from-black/60' : 'from-black/40'} via-transparent to-white/10 pointer-events-none`} />
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
