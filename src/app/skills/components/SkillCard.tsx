'use client';

import { motion } from 'framer-motion';

interface SkillCardProps {
  name: string;
  level: number;
  category: string;
  description: string;
  icon: string;
  className?: string;
}

export default function SkillCard({ name, level, category, description, icon, className = '' }: SkillCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`group flex h-full min-w-0 flex-col rounded-2xl border border-white/10 bg-[#101716]/95 p-4 shadow-[0_12px_36px_rgba(0,0,0,.25)] transition-colors duration-300 hover:border-[#d5ff5f]/40 sm:p-5 lg:p-6 ${className}`}
    >
      <div className="mb-4 flex min-w-0 items-start gap-3">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[#d5ff5f]/20 bg-[#d5ff5f]/[.08] text-xl text-[#d5ff5f] sm:h-12 sm:w-12 sm:text-2xl">
          <span aria-hidden="true">{icon}</span>
        </div>

        <div className="min-w-0 flex-1 pt-0.5">
          <h3 className="break-words text-base font-semibold leading-snug text-white transition-colors group-hover:text-[#d5ff5f] sm:text-lg">
            {name}
          </h3>
          <span className="mt-1 inline-block max-w-full break-words text-xs text-white/50">{category}</span>
        </div>

        <div className="shrink-0 pl-1 text-right">
          <p className="text-xl font-semibold leading-none text-[#d5ff5f] sm:text-2xl">{level}%</p>
          <p className="mt-1 text-[9px] text-white/45 sm:text-[10px]">Proficiency</p>
        </div>
      </div>

      <p className="mb-5 flex-1 text-sm leading-6 text-white/65">{description}</p>

      <div className="relative h-1.5 overflow-hidden rounded-full bg-white/10" aria-label={`${name} proficiency ${level}%`} role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={level}>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-y-0 left-0 rounded-full bg-[#d5ff5f] shadow-[0_0_8px_rgba(213,255,95,.45)]"
        />
      </div>
    </motion.article>
  );
}
