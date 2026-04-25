import { client, urlFor } from "@/lib/sanity";
import { getProjectBySlug, getAllProjects } from "@/lib/queries";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import Button from "@/components/ui/Button";

export const revalidate = 0;

export async function generateStaticParams() {
  const projects = await client.fetch(getAllProjects);
  return projects.map((project: any) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = await client.fetch(getProjectBySlug, { slug: params.slug });

  if (!project) return <div>Проект не найден</div>;

  return (
    <div className="pt-32 pb-32 px-6 bg-[#04070d] min-h-screen">
      <div className="max-w-4xl mx-auto">
        <Link 
          href="/portfolio" 
          className="inline-flex items-center gap-2 text-white/50 hover:text-[#21d4ed] transition-colors mb-12 group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold">Назад к портфолио</span>
        </Link>

        <div className="relative aspect-video rounded-[3rem] overflow-hidden border border-white/10 mb-16 shadow-2xl">
          {project.coverImage && (
            <Image
              src={urlFor(project.coverImage).width(1600).url()}
              alt={project.title}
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
                <span className="text-[#21d4ed] text-xs font-bold uppercase tracking-[0.2em]">{project.category}</span>
                <span className="text-white/20 text-xs font-bold uppercase tracking-[0.2em]">/</span>
                <span className="text-white/40 text-xs font-bold uppercase tracking-[0.2em]">{project.type}</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-8">{project.title}</h1>
            </div>
            
            <div className="text-white/70 text-lg md:text-xl leading-relaxed whitespace-pre-wrap space-y-6">
              {project.description}
            </div>
          </div>

          <div className="w-full md:w-80 shrink-0 space-y-12">
            {project.liveUrl && (
              <Button href={project.liveUrl} target="_blank" rel="noopener noreferrer" variant="primary" className="w-full flex justify-center gap-3 py-4 text-base">
                Смотреть сайт <ExternalLink size={18} />
              </Button>
            )}

            <div className="space-y-6">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 border-b border-white/5 pb-4">Технологии:</h4>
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
