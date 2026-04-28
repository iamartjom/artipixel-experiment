'use client';

import { useState, useEffect } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";
import { client } from "@/lib/sanity";
import { latestProjectsQuery } from "@/lib/queries";
import { urlFor } from "@/lib/sanity";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function PortfolioPreview() {
  const [projects, setProjects] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { t, language } = useLanguage();

  useEffect(() => {
    async function fetchProjects() {
      try {
        const data = await client.fetch(latestProjectsQuery);
        setProjects(data);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchProjects();
  }, []);

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 w-full h-[500px] bg-[#21d4ed]/5 blur-[150px] -translate-y-1/2 pointer-events-none rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-20">
          <SectionHeading
            overline={t("Портфолио", "Portfolio")}
            title={t("Последние работы", "Neueste Projekte")}
            subtitle={t("Каждый проект — это инвестиция в имидж и рост вашего бизнеса.", "Jedes Projekt ist eine Investition in das Image und das Wachstum Ihres Unternehmens.")}
            className="mb-0 max-w-2xl"
          />
          <Button href="/portfolio" variant="ghost" className="hidden md:flex shrink-0">
            {t("Все проекты", "Alle Projekte")}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 mb-16">
          {isLoading ? (
            [1, 2, 3, 4].map((n) => (
              <div key={n} className="aspect-[4/3] rounded-[2rem] bg-white/5 animate-pulse border border-white/5" />
            ))
          ) : (
            projects.map((project, idx) => {
              const projectTitle = language === 'RU' ? project.title : (project.titleDe || project.title);
              const projectType = language === 'RU' ? project.type : (project.typeDe || project.type);
              const projectCategory = language === 'RU' ? project.category : (project.categoryDe || project.category);

              return (
              <motion.div 
                key={project._id} 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, margin: "-100px" }}
                className="group flex flex-col"
              >
                <Link href={`/portfolio/${project.slug}`} className="relative aspect-[4/3] rounded-[2rem] overflow-hidden mb-8 border border-border-custom group-hover:border-accent/30 transition-all duration-700 shadow-2xl bg-surface">
                  {project.coverImage && (
                    <Image
                      src={urlFor(project.coverImage).width(800).auto('format').url()}
                      alt={projectTitle || "Project Cover"}
                      fill
                      priority={idx < 2}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-bg/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-700" />
                  
                  {/* View Case Button (Hover state) */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="px-8 py-4 rounded-full bg-surface/80 backdrop-blur-md border border-accent/30 text-primary font-bold tracking-wide transform translate-y-8 group-hover:translate-y-0 transition-all duration-500 shadow-[0_0_30px_rgba(33,212,237,0.2)]">
                      {t("Смотреть кейс", "Case ansehen")}
                    </div>
                  </div>
                </Link>

                <div className="flex flex-col gap-3 px-4">
                  <div className="flex items-center gap-4">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#21d4ed]">
                      {projectCategory}
                    </p>
                    {projectType && (
                      <span className="text-xs font-medium text-muted border border-border-custom rounded-full px-3 py-1 bg-surface-2">
                        {projectType}
                      </span>
                    )}
                  </div>
                  <h3 className="text-3xl font-bold font-logo tracking-tight text-primary group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent transition-all duration-300">
                    {projectTitle}
                  </h3>
                </div>
              </motion.div>
            )})
          )}
        </div>

        <div className="flex md:hidden justify-center mt-10">
          <Button href="/portfolio" variant="ghost" className="w-full justify-center py-4">
            {t("Все проекты", "Alle Projekte")}
          </Button>
        </div>
      </div>
    </section>
  );
}
