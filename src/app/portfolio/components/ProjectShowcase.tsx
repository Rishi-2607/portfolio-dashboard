'use client';

import { useState } from 'react';
import type { PointerEvent } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface ShowcaseProject {
  id: number;
  title: string;
  category: string;
  technologies: string[];
  description: string;
  image: string;
  alt: string;
  featured: boolean;
  duration: string;
}

interface ProjectShowcaseProps {
  projects: ShowcaseProject[];
  onViewDetails: (id: number) => void;
}

export default function ProjectShowcase({ projects, onViewDetails }: ProjectShowcaseProps) {
  const [activeProjectId, setActiveProjectId] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const activeProject = projects.find((project) => project.id === activeProjectId);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 300, damping: 32, mass: 0.5 });
  const springY = useSpring(pointerY, { stiffness: 300, damping: 32, mass: 0.5 });

  const movePreview = (event: PointerEvent<HTMLLIElement>) => {
    if (event.pointerType === 'touch') return;
    const row = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--spot-x', `${((event.clientX - row.left) / row.width) * 100}%`);
    event.currentTarget.style.setProperty('--spot-y', `${((event.clientY - row.top) / row.height) * 100}%`);
    const previewWidth = Math.min(256, row.width * 0.34);
    const previewHeight = 176;
    const localX = event.clientX - row.left;
    const localY = event.clientY - row.top;
    pointerX.set(Math.max(12, Math.min(localX + 18, row.width - previewWidth - 12)));
    pointerY.set(Math.max(10, Math.min(localY - previewHeight / 2, row.height - previewHeight - 10)));
  };

  return (
    <div
      className="relative"
      onPointerLeave={() => setActiveProjectId(null)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setActiveProjectId(null);
      }}
    >
      <div className="mb-2 hidden grid-cols-[4rem_minmax(0,1fr)_12rem_2rem] gap-4 px-6 font-mono text-[10px] uppercase tracking-[.18em] text-white/40 md:grid">
        <span>Index</span>
        <span>Selected work</span>
        <span>Category / date</span>
        <span aria-hidden="true" />
      </div>

      <ol className="divide-y divide-white/[0.09] border-y border-white/[0.09]">
        {projects.map((project, index) => (
          <motion.li
            key={project.id}
            layout={!prefersReducedMotion}
            onPointerEnter={(event) => {
              setActiveProjectId(project.id);
              movePreview(event);
            }}
            onPointerMove={movePreview}
            style={{
              backgroundImage: activeProjectId === project.id
                ? 'radial-gradient(520px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(193,255,114,0.12), transparent 65%)'
                : 'radial-gradient(420px circle at 50% 50%, rgba(193,255,114,0.025), transparent 70%)',
            }}
            className={`group relative transition-colors duration-300 ${activeProjectId === project.id ? 'bg-white/[0.035]' : 'bg-transparent'}`}
          >
            <button
              type="button"
              aria-label={`Open ${project.title} case study`}
              aria-haspopup="dialog"
              onFocus={() => setActiveProjectId(project.id)}
              onClick={() => onViewDetails(project.id)}
              className="grid w-full min-w-0 grid-cols-[2rem_minmax(0,1fr)_5.25rem] items-center gap-3 px-3 py-5 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C1FF72] sm:grid-cols-[3rem_minmax(0,1fr)_6rem] sm:gap-4 sm:px-5 sm:py-6 md:grid-cols-[4rem_minmax(0,1fr)_12rem_2rem] md:gap-4 md:px-6 md:py-7"
            >
              <span className="self-start pt-1 font-mono text-xs text-white/35 transition-colors group-hover:text-[#C1FF72] group-focus-visible:text-[#C1FF72]">
                {String(index + 1).padStart(2, '0')}
              </span>

              <span className="block min-w-0">
                <span className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="font-mono text-[9px] uppercase tracking-[.15em] text-[#C1FF72] sm:text-[10px]">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="rounded-full border border-[#C1FF72]/30 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[.12em] text-[#d5ff5f]/80 sm:text-[9px]">
                      Featured
                    </span>
                  )}
                </span>
                <span className="block break-words text-lg font-semibold leading-tight tracking-[-.02em] text-white transition-colors duration-200 group-hover:text-[#C1FF72] group-focus-visible:text-[#C1FF72] sm:text-xl md:text-2xl">
                  {project.title}
                </span>
                <span className="mt-2 line-clamp-2 block max-w-3xl text-xs leading-5 text-white/55 sm:text-sm sm:leading-6">
                  {project.description}
                </span>
                <span className="mt-3 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 4).map((technology) => (
                    <span key={technology} className="rounded-md border border-white/[.08] bg-white/[.025] px-2 py-1 text-[9px] text-white/55 sm:text-[10px]">
                      {technology}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="self-center font-mono text-[9px] text-white/40">+{project.technologies.length - 4}</span>
                  )}
                </span>
              </span>

              <span className="hidden min-w-0 flex-col gap-1.5 md:flex">
                <span className="truncate text-xs text-white/70">{project.category}</span>
                <span className="truncate font-mono text-[10px] text-white/40">{project.duration}</span>
              </span>

              <span className="relative block aspect-[4/3] w-[5.25rem] overflow-hidden rounded-lg border border-white/10 bg-[#111a1e] sm:w-24 md:hidden">
                <AppImage src={project.image} alt={project.alt} className="h-full w-full object-cover" />
              </span>

              <span className="hidden h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/55 transition-all group-hover:translate-x-1 group-hover:border-[#C1FF72]/40 group-hover:text-[#C1FF72] group-focus-visible:translate-x-1 group-focus-visible:border-[#C1FF72]/40 group-focus-visible:text-[#C1FF72] md:flex">
                <Icon name="ArrowUpRightIcon" size={18} />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {activeProject?.id === project.id && (
                <motion.div
                  key={activeProject.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.18, ease: 'easeOut' }}
                  style={{ left: prefersReducedMotion ? pointerX : springX, top: prefersReducedMotion ? pointerY : springY, width: 'min(16rem, 34%)', height: 176 }}
                  className="pointer-events-none absolute z-10 hidden overflow-hidden rounded-lg border border-[#C1FF72]/30 bg-[#101716] shadow-[0_16px_42px_rgba(0,0,0,.45)] md:block"
                  aria-hidden="true"
                >
                  <AppImage src={project.image} alt="" className="h-full w-full object-cover" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent px-3 pb-2.5 pt-10">
                    <p className="font-mono text-[9px] uppercase tracking-[.16em] text-[#C1FF72]">{project.category}</p>
                    <p className="mt-1 line-clamp-1 text-sm font-semibold text-white">{project.title}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
