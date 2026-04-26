'use client';

import { useState, useEffect } from "react";
import { client, urlFor } from "@/lib/sanity";
import { getProjectBySlug } from "@/lib/queries";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import Button from "@/components/ui/Button";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const [project, setProject] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { t, language } = useLanguage();

  useEffect(() => {
    async function fetchProject() {
      try {
        const data = await client.fetch(getProjectBySlug, { slug: params.slug });
        setProject(data);
      } catch (error) {
        console.error("Failed to fetch project:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchProject();
  }, [params.slug]);

  if (isLoading) {
    return (
      <div className="pt-32 pb-32 px-6 bg-[#04070d] min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#21d4ed]/20 border-t-[#21d4ed] rounded-full animate-spin" />
      </div>
    );
  }

  if (!project) return (
    <div className="pt-32 pb-32 px-6 bg-[#04070d] min-h-screen text-center">
      <h2 className="text-2xl text-white font-bold mb-6">{t("Проект не найден", "Projekt nicht gefunden")}</h2>
      <Link href="/portfolio" className="text-[#21d4ed] font-bold underline">
        {t("Вернуться в портфолио", "Zurück zum Portfolio")}
      </Link>
    </div>
  );

  const title = language === 'RU' ? project.title : (project.titleDe || project.title);
  const description = language === 'RU' ? project.description : (project.descriptionDe || project.description);
  const type = language === 'RU' ? project.type : (project.typeDe || project.type);
  const category = language === 'RU' ? project.category : (project.categoryDe || project.category);

  return (
    <div className="pt-32 pb-32 px-6 bg-[#04070d] min-h-screen">
      <div className="max-w-4xl mx-auto">
        <Link 
          href="/portfolio" 
          className="inline-flex items-center gap-2 text-white/50 hover:text-[#21d4ed] transition-colors mb-12 group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold">{t("Назад к портфолио", "Zurück zum Portfolio")}</span>
        </Link>

        <div className="relative aspect-video rounded-[3rem] overflow-hidden border border-white/10 mb-16 shadow-2xl">
          {project.coverImage && (
            <Image
              src={urlFor(project.coverImage).width(1600).url()}
              alt={title}
              fill
              className="object-cover"
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#04070d] via-transparent to-transparent opacity-60" />
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start gap-12 lg:gap-20">
          <div className="flex-grow space-y-8">
            <div>
              <div className="flex gap-3 mb-6">
                <span className="text-[#21d4ed] text-xs font-bold uppercase tracking-[0.2em]">{category}</span>
                <span className="text-white/20 text-xs font-bold uppercase tracking-[0.2em]">/</span>
                <span className="text-white/40 text-xs font-bold uppercase tracking-[0.2em]">{type}</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-8">{title}</h1>
            </div>
            
            <div className="text-white/70 text-lg md:text-xl leading-relaxed whitespace-pre-wrap space-y-6">
              {description}
            </div>
          </div>

          <div className="w-full md:w-80 shrink-0 space-y-12">
            {project.liveUrl && (
              <Button href={project.liveUrl} target="_blank" rel="noopener noreferrer" variant="primary" className="w-full flex justify-center gap-3 py-4 text-base">
                {t("Смотреть сайт", "Website ansehen")} <ExternalLink size={18} />
              </Button>
            )}

            <div className="space-y-6">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 border-b border-white/5 pb-4">
                {t("Технологии:", "Technologien:")}
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.tags?.map((tag: string) => (
                  <span key={tag} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-xs font-bold text-white/80 hover:border-[#21d4ed]/30 hover:text-white transition-colors">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
