'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface TimelineItem {
  year: string;
  title: string;
  skills: string[];
  description: string;
}

interface SkillTimelineProps {
  timeline: TimelineItem[];
  className?: string;
}

export default function SkillTimeline({ timeline, className = '' }: SkillTimelineProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const activeItem = timeline[activeIndex];

  if (!activeItem) return null;

  return (
    <section className={`w-full min-w-0 rounded-2xl border border-white/10 bg-[#111a1e]/85 p-5 shadow-[0_0_25px_rgba(0,0,0,0.3)] sm:p-8 ${className}`}>
      <header className="mb-8 text-center">
        <p className="mb-2 font-mono text-[10px] uppercase tracking-[.2em] text-[#C1FF72]">Progress, in practice</p>
        <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Skill Development <span className="text-[#C1FF72]">Journey</span>
        </h3>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-zinc-400">
          A few milestones that shaped how I build for the web.
        </p>
      </header>

      <nav aria-label="Skill development milestones" className="mb-5 grid w-full grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
        {timeline.map((item, index) => {
          const isActive = index === activeIndex;

          return (
            <button
              key={`${item.year}-${item.title}`}
              type="button"
              aria-current={isActive ? 'step' : undefined}
              aria-pressed={isActive}
              onClick={() => setActiveIndex(index)}
              className={`group relative isolate flex min-h-[58px] min-w-0 items-center gap-3 overflow-hidden rounded-lg border px-3 py-2.5 text-left transition-colors ${
                isActive
                  ? 'border-[#C1FF72]/35 bg-[#C1FF72]/[0.06]'
                  : 'border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12] hover:bg-white/[0.05]'
              }`}
            >
              {isActive && !reduceMotion && (
                <motion.span
                  layoutId="skill-timeline-active-year"
                  className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-br from-[#C1FF72]/[0.09] to-transparent"
                  transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  aria-hidden="true"
                />
              )}
              <span
                aria-hidden="true"
                className={`h-2.5 w-2.5 shrink-0 rounded-full border transition-all ${
                  isActive
                    ? 'border-[#C1FF72] bg-[#C1FF72] shadow-[0_0_12px_rgba(193,255,114,.45)]'
                    : 'border-zinc-600 bg-[#111313] group-hover:border-zinc-300'
                }`}
              />
              <span className={`text-xs font-mono leading-5 transition-colors ${isActive ? 'text-white' : 'text-zinc-500 group-hover:text-zinc-300'}`}>
                {item.year}
              </span>
            </button>
          );
        })}
      </nav>

      <div role="region" aria-label="Selected skill milestone" aria-live="polite" className="w-full min-w-0 overflow-hidden rounded-xl border border-white/10 bg-[#0b0e0d]/75 p-5 sm:p-7 lg:p-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            key={`${activeItem.year}-${activeItem.title}`}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: reduceMotion ? 0 : 0.28, ease: 'easeOut' }}
            className="space-y-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div className="min-w-0">
                <p className="mb-2 font-mono text-[11px] uppercase tracking-[.16em] text-[#C1FF72]">{activeItem.year}</p>
                <h4 className="text-xl font-bold leading-tight tracking-tight text-white sm:text-2xl">{activeItem.title}</h4>
              </div>
              <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[.12em] text-zinc-500">
                {String(activeIndex + 1).padStart(2, '0')} / {String(timeline.length).padStart(2, '0')}
              </span>
            </div>

            <p className="text-sm leading-6 text-zinc-300 sm:text-base sm:leading-7">{activeItem.description}</p>

            <div className="flex flex-wrap gap-2">
              {activeItem.skills.map((skill) => (
                <span key={skill} className="rounded-full border border-[#C1FF72]/25 bg-[#C1FF72]/[0.07] px-3 py-1.5 text-xs text-[#d5e8b7]">
                  {skill}
                </span>
              ))}
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}
