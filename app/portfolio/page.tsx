'use client';

import { useState, useEffect } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { client, urlFor } from "@/lib/sanity";
import { getAllProjects } from "@/lib/queries";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import FooterCTA from "@/components/sections/CTA";
import { useLanguage } from "@/components/providers/LanguageProvider";

const categoriesRU = ["Все", "Здоровье и медицина", "Ремесло и строительство", "Недвижимость", "Красота и эстетика", "Мероприятия", "Прочее"];
const categoriesDE = ["Alle", "Gesundheit & Medizin", "Handwerk & Bau", "Immobilien", "Schönheit & Ästhetik", "Events", "Sonstiges"];

export default function PortfolioPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [activeFilter, setActiveFilter] = useState("Все");
  const [activeFilterDe, setActiveFilterDe] = useState("Alle");
  const [isLoading, setIsLoading] = useState(true);
  const { t, language } = useLanguage();

  useEffect(() => {
    async function fetchProjects() {
      try {
        const data = await client.fetch(getAllProjects);
        if (data) {
          setProjects(data);
        }
      } catch (error) {
        console.error("Failed to fetch projects:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchProjects();
  }, []);

  const handleFilterClick = (idx: number) => {
    setActiveFilter(categoriesRU[idx]);
    setActiveFilterDe(categoriesDE[idx]);
  };

  const filteredProjects = activeFilter === "Все" 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="pt-32 pb-0">
      <div className="max-w-7xl mx-auto px-6 pb-32">
        <SectionHeading
          overline={t("Работы", "Referenzen")}
          title={t("Портфолио", "Portfolio")}
          subtitle={t("Смесь реальных проектов и концептов, отражающих мой взгляд на современный веб.", "Eine Mischung aus realen Projekten und Konzepten, die meine Sicht auf das moderne Web widerspiegeln.")}
        />

        <div className="flex flex-wrap gap-3 mt-12 mb-16">
          {(language === 'RU' ? categoriesRU : categoriesDE).map((cat, idx) => (
            <button
              key={cat}
              onClick={() => handleFilterClick(idx)}
              className={`px-6 py-2.5 rounded-full text-sm font-bold border transition-all duration-300 ${
                (language === 'RU' ? activeFilter : activeFilterDe) === cat 
                  ? "bg-[#21d4ed] text-[#04070d] border-[#21d4ed]" 
                  : "bg-transparent text-white/60 border-white/10 hover:border-white/30 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          <AnimatePresence mode="popLayout">
            {isLoading ? (
              [1, 2, 3, 4, 5, 6].map(n => (
                <div key={n} className="aspect-[4/3] rounded-[2rem] bg-surface animate-pulse border border-white/5" />
              ))
            ) : (
              filteredProjects.map((project, idx) => {
                const projectTitle = language === 'RU' ? project.title : (project.titleDe || project.title);
                const projectType = language === 'RU' ? project.type : (project.typeDe || project.type);
                const projectCategory = language === 'RU' ? project.category : (project.categoryDe || project.category);

                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5 }}
                    key={project._id}
                    className="group flex flex-col"
                  >
                    <Link href={`/portfolio/${project.slug}`} className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-6 border border-white/10 group-hover:border-[#21d4ed]/50 transition-all duration-700 shadow-2xl">
                      {project.coverImage && (
                        <Image
                          src={urlFor(project.coverImage).width(1200).url()}
                          alt={projectTitle}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
                        />
                      )}
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-700" />
                      
                      {/* View Case Button (Hover state) */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <span className="px-6 py-3 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white font-bold text-sm tracking-wide transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                          {t("Смотреть кейс", "Case ansehen")}
                        </span>
                      </div>

                      <div className="absolute top-4 left-4 flex gap-2">
                        {projectType && (
                          <span className={`text-[10px] font-black uppercase px-3 py-1.5 rounded-full ${
                            project.type === "Концепт" ? "bg-white/10 text-white backdrop-blur-sm border border-white/20" : "bg-[#21d4ed] text-[#04070d]"
                          }`}>
                            {projectType}
                          </span>
                        )}
                      </div>
                    </Link>

                    <div className="flex flex-col gap-2 px-2">
                      <div className="flex items-center gap-3">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#21d4ed]">
                          {projectCategory}
                        </p>
                      </div>
                      <h3 className="text-3xl font-bold tracking-tight text-white group-hover:text-[#21d4ed] transition-colors duration-300">
                        {projectTitle}
                      </h3>
                    </div>
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </motion.div>
      </div>
      <FooterCTA />
    </div>
  );
}
