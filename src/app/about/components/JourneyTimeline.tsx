'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Icon from '@/components/ui/AppIcon';

interface Milestone {
  id: number;
  year: string;
  title: string;
  company: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

interface JourneyTimelineProps {
  milestones: Milestone[];
}

export default function JourneyTimeline({ milestones }: JourneyTimelineProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const timelineRef = useRef<HTMLDivElement>(null);
  const wheelLockUntil = useRef(0);
  const reduceMotion = useReducedMotion();
  const activeMilestone = milestones[activeIndex];

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline || milestones.length < 2) return;

    const handleWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) < 10) return;

      const direction = event.deltaY > 0 ? 1 : -1;
      const nextIndex = activeIndex + direction;
      if (nextIndex < 0 || nextIndex >= milestones.length) return;

      event.preventDefault();
      if (Date.now() < wheelLockUntil.current) return;

      wheelLockUntil.current = Date.now() + 560;
      setActiveIndex(nextIndex);
    };

    timeline.addEventListener('wheel', handleWheel, { passive: false });
    return () => timeline.removeEventListener('wheel', handleWheel);
  }, [activeIndex, milestones.length]);

  if (!activeMilestone) return null;

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[.2em] text-[#d5ff5f]">A few defining chapters</p>
          <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">My professional journey</h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">
            From computer science fundamentals to building and shipping production web products.
          </p>
        </div>
        <p className="flex shrink-0 items-center gap-2 font-mono text-[10px] uppercase tracking-[.16em] text-zinc-500">
          <span className="h-1.5 w-1.5 rounded-full bg-[#d5ff5f]" aria-hidden="true" />
          Scroll to move through the timeline
        </p>
      </header>

      <div ref={timelineRef} className="w-full min-w-0 space-y-5">
        <nav aria-label="Professional milestones" className="grid w-full grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
          {milestones.map((milestone, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={milestone.id}
                type="button"
                aria-current={isActive ? 'step' : undefined}
                aria-pressed={isActive}
                onClick={() => setActiveIndex(index)}
                className={`group relative isolate flex min-h-[58px] w-full min-w-0 items-center gap-3 overflow-hidden rounded-lg border px-3 py-2.5 text-left transition-colors ${
                  isActive
                    ? 'border-[#d5ff5f]/35 bg-[#d5ff5f]/[0.06]'
                    : 'border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12] hover:bg-white/[0.05]'
                }`}
              >
                {isActive && !reduceMotion && (
                  <motion.span
                    layoutId="journey-active-year"
                    className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-br from-[#d5ff5f]/[0.09] to-transparent"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    aria-hidden="true"
                  />
                )}
                <span className={`relative h-2.5 w-2.5 shrink-0 rounded-full border transition-all ${
                  isActive
                    ? 'border-[#d5ff5f] bg-[#d5ff5f] shadow-[0_0_12px_rgba(213,255,95,.55)]'
                    : 'border-zinc-600 bg-[#111313] group-hover:border-zinc-300'
                }`} aria-hidden="true" />
                <motion.span
                  key={milestone.year}
                  initial={reduceMotion ? false : { opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }}
                  className={`min-w-0 text-xs leading-5 transition-colors ${isActive ? 'text-white' : 'text-zinc-500 group-hover:text-zinc-300'}`}
                >
                  {milestone.year}
                </motion.span>
              </button>
            );
          })}
        </nav>

        <div
          role="region"
          aria-label="Selected milestone details"
          aria-live="polite"
          className="w-full min-w-0 overflow-hidden rounded-xl border border-white/10 bg-[#0b0e0d]/75 p-5 sm:p-7 lg:p-8"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={activeMilestone.id}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: reduceMotion ? 0 : 0.28, ease: 'easeOut' }}
              className="space-y-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div className="min-w-0">
                  <p className="mb-2 font-mono text-[11px] uppercase tracking-[.16em] text-[#d5ff5f]">{activeMilestone.year}</p>
                  <h4 className="text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">{activeMilestone.title}</h4>
                  <p className="mt-2 text-sm text-zinc-400">{activeMilestone.company}</p>
                </div>
                <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[.12em] text-zinc-500">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(milestones.length).padStart(2, '0')}
                </span>
              </div>

              <p className="max-w-3xl text-sm leading-6 text-zinc-300 sm:text-base sm:leading-7">{activeMilestone.description}</p>

              <div className="grid gap-7 md:grid-cols-[minmax(0,1.4fr)_minmax(180px,.6fr)]">
                <div>
                  <h5 className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.14em] text-zinc-300">
                    <Icon name="CheckCircleIcon" size={16} className="text-[#d5ff5f]" />
                    Selected outcomes
                  </h5>
                  <ul className="space-y-3">
                    {activeMilestone.achievements.map((achievement) => (
                      <li key={achievement} className="flex items-start gap-3 text-sm leading-6 text-zinc-400">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d5ff5f]/80" aria-hidden="true" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <aside className="border-t border-white/10 pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                  <h5 className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.14em] text-zinc-300">
                    <Icon name="CodeBracketIcon" size={16} className="text-[#d5ff5f]" />
                    Tools &amp; technologies
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {activeMilestone.technologies.map((technology) => (
                      <span key={technology} className="rounded-full border border-white/10 bg-white/[.03] px-3 py-1.5 text-xs text-zinc-400">
                        {technology}
                      </span>
                    ))}
                  </div>
                </aside>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
