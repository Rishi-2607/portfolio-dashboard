'use client';

import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface ProjectCardProps {
  project: {
    id: number;
    title: string;
    category: string;
    technologies: string[];
    description: string;
    image: string;
    alt: string;
    metrics: { label: string; value: string }[];
    demoUrl?: string;
    githubUrl?: string;
    featured: boolean;
  };
  onViewDetails: (id: number) => void;
}

export default function ProjectCard({ project, onViewDetails }: ProjectCardProps) {
  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#101716]/95 shadow-[0_12px_36px_rgba(0,0,0,.28)] transition duration-300 hover:-translate-y-1 hover:border-[#d5ff5f]/45 hover:shadow-[0_18px_42px_rgba(0,0,0,.4)]">
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#171e1a]">
        <AppImage
          src={project.image}
          alt={project.alt}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-80 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100" />

        {project.featured && (
          <span className="absolute left-3 top-3 rounded-full border border-[#d5ff5f]/40 bg-[#10130d]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[.16em] text-[#d5ff5f] backdrop-blur sm:left-4 sm:top-4 sm:text-xs">
            Featured
          </span>
        )}

        <div className="absolute bottom-3 left-3 right-3 flex gap-2 sm:bottom-4 sm:left-4 sm:right-4 sm:translate-y-2 sm:opacity-0 sm:transition sm:duration-300 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-within:translate-y-0 sm:group-focus-within:opacity-100">
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-[#d5ff5f] px-3 text-xs font-semibold text-[#10130d] transition hover:bg-[#e4ff9a] sm:text-sm">
              <Icon name="ArrowTopRightOnSquareIcon" size={16} /> Live Demo
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} source code on GitHub`} className="inline-flex min-h-10 w-11 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-black/55 text-white backdrop-blur transition hover:border-[#d5ff5f] hover:text-[#d5ff5f]">
              <Icon name="CodeBracketIcon" size={18} />
            </a>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5 lg:p-6">
        <div className="mb-3 min-w-0">
          <span className="mb-2 inline-flex max-w-full rounded-full border border-[#d5ff5f]/25 bg-[#d5ff5f]/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[.14em] text-[#d5ff5f] sm:text-[11px]">
            <span className="truncate">{project.category}</span>
          </span>
          <h3 className="line-clamp-2 break-words text-lg font-semibold leading-snug tracking-[-.02em] text-white transition-colors group-hover:text-[#d5ff5f] sm:text-xl">
            {project.title}
          </h3>
        </div>

        <p className="mb-4 line-clamp-3 text-sm leading-6 text-white/65">{project.description}</p>

        <div className="mb-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((technology) => (
            <span key={technology} className="max-w-full rounded-md border border-white/10 bg-white/[.04] px-2 py-1 text-[10px] text-white/75 sm:text-[11px]">
              <span className="block truncate">{technology}</span>
            </span>
          ))}
          {project.technologies.length > 4 && <span className="self-center text-[10px] text-white/45">+{project.technologies.length - 4}</span>}
        </div>

        <div className="mb-4 grid grid-cols-3 gap-2 border-y border-white/10 py-3 sm:gap-3">
          {project.metrics.slice(0, 3).map((metric) => (
            <div key={metric.label} className="min-w-0 text-center">
              <p className="break-words text-sm font-semibold leading-tight text-[#d5ff5f] sm:text-base">{metric.value}</p>
              <p className="mt-1 break-words text-[9px] leading-tight text-white/50 sm:text-[10px]">{metric.label}</p>
            </div>
          ))}
        </div>

        <button onClick={() => onViewDetails(project.id)} className="mt-auto inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[.04] px-4 py-2.5 text-sm font-semibold text-white transition hover:border-[#d5ff5f]/50 hover:bg-[#d5ff5f] hover:text-[#10130d] focus-visible:border-[#d5ff5f]">
          View case study <Icon name="ArrowRightIcon" size={17} />
        </button>
      </div>
    </article>
  );
}
