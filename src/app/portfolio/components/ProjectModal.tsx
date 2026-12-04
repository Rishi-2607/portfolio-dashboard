'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface ProjectModalProps {
  project: {
    id: number;
    title: string;
    category: string;
    technologies: string[];
    description: string;
    fullDescription: string;
    image: string;
    alt: string;
    additionalImages: { url: string; alt: string }[];
    challenge: string;
    solution: string;
    results: string[];
    metrics: { label: string; value: string }[];
    testimonial?: { text: string; author: string; role: string; company: string };
    demoUrl?: string;
    githubUrl?: string;
    duration: string;
    team: string;
  } | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => setIsMounted(true), []);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isMounted) return null;

  return createPortal((
    <AnimatePresence>
      {isOpen && project && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/75 px-3 py-4 backdrop-blur-sm sm:items-center sm:p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: 'easeOut' }}
            className="relative my-auto flex max-h-[calc(100dvh-2rem)] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#101413] text-white shadow-[0_30px_100px_rgba(0,0,0,.7)] sm:max-h-[88vh]"
          >
            <div className="relative h-[220px] shrink-0 sm:h-[280px]">
              <AppImage src={project.image} alt={project.alt} className="absolute inset-0 h-full w-full object-cover object-center" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101413] via-[#101413]/45 to-black/10" />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur-md transition hover:border-[#C1FF72]/60 hover:text-[#C1FF72] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C1FF72] sm:right-6 sm:top-6"
              >
                <Icon name="XMarkIcon" size={20} />
              </button>
              <div className="absolute inset-x-0 bottom-0 px-5 pb-6 pt-16 sm:px-9 sm:pb-8">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#C1FF72]/35 bg-black/35 px-3 py-1 font-mono text-[10px] uppercase tracking-[.15em] text-[#C1FF72] backdrop-blur">{project.category}</span>
                  <span className="font-mono text-xs text-white/60">{project.duration}</span>
                </div>
                <h2 id="project-dialog-title" className="max-w-3xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">{project.title}</h2>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-white/75 sm:text-base">{project.description}</p>
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-9 sm:py-8">
              <div className="mb-7 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span key={technology} className="rounded-md border border-white/10 bg-white/[.035] px-2.5 py-1.5 text-xs text-white/70">{technology}</span>
                ))}
              </div>

              {(project.demoUrl || project.githubUrl) && (
                <div className="mb-8 flex flex-wrap gap-3">
                  {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-[#C1FF72] px-4 py-2.5 text-sm font-semibold text-[#101413] transition hover:bg-[#d5ff9a]"><Icon name="ArrowTopRightOnSquareIcon" size={17} />Live project</a>}
                  {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-white/80 transition hover:border-white/35 hover:text-white"><Icon name="CodeBracketIcon" size={17} />Source code</a>}
                </div>
              )}

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-white/[.08] bg-white/[.025] p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[.16em] text-white/40">Contribution</p>
                  <p className="mt-2 text-sm leading-6 text-white/80">{project.team}</p>
                </div>
                <div className="rounded-xl border border-white/[.08] bg-white/[.025] p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[.16em] text-white/40">Timeline</p>
                  <p className="mt-2 text-sm leading-6 text-white/80">{project.duration}</p>
                </div>
              </div>

              <section className="mt-9">
                <p className="font-mono text-[10px] uppercase tracking-[.18em] text-[#C1FF72]">Overview</p>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-white/70 sm:text-base">{project.fullDescription}</p>
              </section>

              {project.metrics.length > 0 && (
                <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="rounded-xl border border-white/[.08] bg-white/[.025] p-4">
                      <p className="text-2xl font-semibold tracking-tight text-[#C1FF72] sm:text-3xl">{metric.value}</p>
                      <p className="mt-1 text-xs text-white/50">{metric.label}</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-9 grid gap-8 md:grid-cols-2">
                <section>
                  <p className="font-mono text-[10px] uppercase tracking-[.18em] text-[#C1FF72]">Challenge</p>
                  <p className="mt-3 text-sm leading-7 text-white/70">{project.challenge}</p>
                </section>
                <section>
                  <p className="font-mono text-[10px] uppercase tracking-[.18em] text-[#C1FF72]">Approach</p>
                  <p className="mt-3 text-sm leading-7 text-white/70">{project.solution}</p>
                </section>
              </div>

              {project.additionalImages.length > 0 && (
                <section className="mt-9">
                  <p className="font-mono text-[10px] uppercase tracking-[.18em] text-[#C1FF72]">Gallery</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {project.additionalImages.map((image) => <div key={image.url} className="overflow-hidden rounded-xl border border-white/10"><AppImage src={image.url} alt={image.alt} className="aspect-video w-full object-cover" /></div>)}
                  </div>
                </section>
              )}

              <section className="mt-9">
                <p className="font-mono text-[10px] uppercase tracking-[.18em] text-[#C1FF72]">Highlights</p>
                <ul className="mt-4 space-y-3">
                  {project.results.map((result) => <li key={result} className="flex gap-3 text-sm leading-6 text-white/70"><Icon name="CheckIcon" size={18} className="mt-1 shrink-0 text-[#C1FF72]" /><span>{result}</span></li>)}
                </ul>
              </section>

              {project.testimonial && (
                <blockquote className="mt-9 rounded-xl border border-[#C1FF72]/15 bg-[#C1FF72]/[.04] p-5 sm:p-6">
                  <p className="text-sm leading-7 text-white/75">“{project.testimonial.text}”</p>
                  <footer className="mt-4 text-xs text-white/45">{project.testimonial.author} · {project.testimonial.role} at {project.testimonial.company}</footer>
                </blockquote>
              )}
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  ), document.body);
}
