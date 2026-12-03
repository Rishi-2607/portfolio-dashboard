'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Icon from '@/components/ui/AppIcon';

interface HeroSectionProps {
  isHydrated: boolean;
}

const greetings = ['Hello', 'नमस्ते', 'Hola', 'Bonjour', 'Ciao'];

function AnimatedGreeting() {
  const [greetingIndex, setGreetingIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const interval = window.setInterval(() => {
        setGreetingIndex((current) => (current + 1) % greetings.length);
    }, 2200);
    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  return (
    <p className="mb-5 flex flex-wrap items-center gap-x-2 font-mono text-[10px] uppercase tracking-[.2em] text-[#a5d6a7] sm:text-xs sm:tracking-[.26em]">
      <span className="inline-grid min-w-[5.5rem]" aria-hidden="true">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={greetings[greetingIndex]}
            initial={reduceMotion ? false : { opacity: 0, y: 10, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -10, filter: 'blur(4px)' }}
            transition={{ duration: reduceMotion ? 0 : 0.35 }}
            className="col-start-1 row-start-1"
          >
            {greetings[greetingIndex]}
          </motion.span>
        </AnimatePresence>
      </span>
      <span>, I&apos;m Rishikant <span aria-hidden="true">👋</span></span>
    </p>
  );
}

const HeroSection = (_props: HeroSectionProps) => (
  <section className="relative overflow-hidden bg-transparent px-5 pb-16 pt-24 sm:px-8 sm:pt-28 lg:min-h-[calc(100svh-4rem)] lg:px-12 lg:pb-12">
    <div className="site-grain absolute inset-0" aria-hidden="true" />

    <div className="relative mx-auto grid max-w-[1440px] items-center gap-10 lg:min-h-[calc(100svh-8rem)] lg:grid-cols-[1.15fr_.85fr] lg:gap-8">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, ease: [.22, 1, .36, 1] }} className="relative z-10">
        <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-[11px] uppercase tracking-[.2em] text-[#c8cec0]">
          <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d5ff5f] opacity-50" /><span className="relative inline-flex h-2 w-2 rounded-full bg-[#d5ff5f]" /></span>
          Full-stack developer · India
        </div>

        <AnimatedGreeting />
        <h1 className="max-w-4xl font-[var(--font-display)] text-[clamp(2.7rem,10vw,8.8rem)] font-semibold uppercase leading-[.84] tracking-[-.075em] text-[#f2f3ec]">
          Full-stack<br />
          <span className="relative inline-block text-[#d5ff5f]">developer<span className="absolute -right-4 top-0 text-[.28em] tracking-normal sm:-right-5">↗</span></span>
        </h1>

        <div className="mt-7 flex flex-col gap-6 border-l border-[#d5ff5f]/50 pl-4 sm:mt-9 sm:flex-row sm:items-end sm:justify-between sm:gap-8 sm:pl-5 xl:gap-12">
          <p className="max-w-md text-sm leading-6 text-[#a3a79e] sm:text-base sm:leading-7 xl:text-lg">
            I build web products from the first interaction to the systems behind them—thoughtful interfaces, dependable APIs, and the details that make them feel right.
          </p>
          <div className="flex shrink-0 flex-wrap gap-2.5 sm:gap-3">
            <Link href="/portfolio" className="group inline-flex items-center gap-2 rounded-full bg-[#d5ff5f] px-4 py-3 text-xs font-semibold text-[#10130d] transition-transform hover:-translate-y-1 sm:gap-3 sm:px-6 sm:py-3.5 sm:text-sm">
              Explore selected work <Icon name="ArrowRightIcon" size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-3 text-xs text-[#e8eadf] transition-colors hover:border-[#d5ff5f]/60 hover:text-[#d5ff5f] sm:px-6 sm:py-3.5 sm:text-sm">Let&apos;s talk <span aria-hidden="true">↗</span></Link>
          </div>
        </div>

        <div className="mt-9 grid max-w-xl grid-cols-3 border-y border-white/10 py-4 sm:mt-12 sm:py-5">
          <div><p className="font-mono text-xl text-[#f2f3ec] sm:text-2xl">01<span className="text-[#d5ff5f]">+</span></p><p className="hero-metrics-label mt-1 text-[9px] uppercase tracking-[.12em] text-[#858b80] sm:text-[10px] sm:tracking-[.14em]">Year in production</p></div>
          <div className="border-l border-white/10 pl-3 sm:pl-5"><p className="font-mono text-xl text-[#f2f3ec] sm:text-2xl">17<span className="text-[#d5ff5f]">%</span></p><p className="hero-metrics-label mt-1 text-[9px] uppercase tracking-[.12em] text-[#858b80] sm:text-[10px] sm:tracking-[.14em]">Fewer page errors</p></div>
          <div className="border-l border-white/10 pl-3 sm:pl-5"><p className="font-mono text-xl text-[#f2f3ec] sm:text-2xl">MERN</p><p className="hero-metrics-label mt-1 text-[9px] uppercase tracking-[.12em] text-[#858b80] sm:text-[10px] sm:tracking-[.14em]">Core stack</p></div>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .1 }} className="relative mx-auto w-full max-w-[590px] lg:justify-self-end">
        <p className="mb-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[.2em] text-[#777e72] sm:text-[10px] sm:tracking-[.28em]"><span>Selected work / 2024—25</span><span>Case 01</span></p>
        <div className="group relative aspect-[1.12] overflow-hidden border border-white/15 bg-[#171a15] shadow-[12px_12px_0_0_rgba(213,255,95,.12)] sm:aspect-[1.18]">
          <div className="absolute inset-0 bg-[linear-gradient(135deg,#20251d,#10130f_70%)]" />
          <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(213,255,95,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(213,255,95,.12)_1px,transparent_1px)] [background-size:34px_34px]" />
          <div className="absolute bottom-0 left-0 top-0 w-[46%] overflow-hidden border-r border-white/10 sm:w-[42%]">
            <Image src="/profile-img.png" alt="Portrait of Rishikant Yadav" fill priority sizes="(max-width: 1024px) 45vw, 250px" className="object-cover object-[50%_25%] grayscale-[.18] transition duration-700 hover:grayscale-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080a0b]/90 via-transparent to-[#080a0b]/15" />
            <div className="absolute bottom-3 left-3 right-2 sm:bottom-5 sm:left-5"><p className="font-mono text-[8px] uppercase tracking-[.17em] text-[#d5ff5f] sm:text-[9px]">Rishikant Yadav</p><p className="mt-1 text-[9px] text-white/65 sm:text-[11px]">Developer · India</p></div>
          </div>
          <div className="absolute right-[4%] top-[10%] w-[51%] overflow-hidden border border-[#d5ff5f]/20 bg-[#0c0f0b] shadow-2xl transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-1deg] sm:right-[6%] sm:w-[53%]">
            <div className="flex h-7 items-center gap-1.5 border-b border-white/10 px-3"><i className="h-1.5 w-1.5 rounded-full bg-[#e98468]"/><i className="h-1.5 w-1.5 rounded-full bg-[#d9bb68]"/><i className="h-1.5 w-1.5 rounded-full bg-[#8bbd77]"/><span className="ml-2 font-mono text-[7px] tracking-wider text-white/35">GSC ANALYZER / OVERVIEW</span></div>
            <div className="grid grid-cols-[.62fr_1.38fr] gap-3 p-3 sm:gap-4 sm:p-5">
              <div className="space-y-2 border-r border-white/10 pr-2"><div className="mb-4 font-mono text-[7px] uppercase tracking-[.2em] text-[#d5ff5f]">Workspace</div><div className="h-1 w-full bg-white/15"/><div className="h-1 w-3/4 bg-white/10"/><div className="h-1 w-5/6 bg-white/10"/><div className="mt-6 h-1 w-2/3 bg-white/10"/></div>
              <div><div className="mb-3 flex items-end justify-between"><div><p className="font-mono text-[7px] uppercase tracking-[.18em] text-white/40">Search performance</p><p className="mt-1 text-sm font-medium text-white sm:text-lg">One clear view</p></div><span className="font-mono text-[7px] text-white/35">CONCEPT</span></div><svg viewBox="0 0 300 75" className="h-12 w-full sm:h-16" role="img" aria-label="Illustrative search performance chart"><path d="M0 63 C20 58 26 62 42 48 S65 51 82 42 103 49 124 32 150 41 171 27 191 35 207 22 230 31 250 16 278 24 300 5" fill="none" stroke="#D5FF5F" strokeWidth="2"/><path d="M0 63 C20 58 26 62 42 48 S65 51 82 42 103 49 124 32 150 41 171 27 191 35 207 22 230 31 250 16 278 24 300 5 V75 H0Z" fill="url(#chart-fill)"/><defs><linearGradient id="chart-fill" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#D5FF5F" stopOpacity=".22"/><stop offset="1" stopColor="#D5FF5F" stopOpacity="0"/></linearGradient></defs></svg></div>
            </div>
          </div>
          <Link href="/portfolio" className="absolute bottom-[8%] right-[4%] z-10 w-[52%] border border-white/15 bg-[#d5ff5f] p-3 text-[#10130d] shadow-xl transition-transform duration-500 hover:translate-x-1 hover:translate-y-1 sm:right-[6%] sm:p-5">
            <p className="font-mono text-[8px] uppercase tracking-[.2em]">Featured project / 2025</p><p className="mt-2 text-lg font-semibold leading-tight tracking-[-.04em] sm:text-2xl">Search data.<br/>Made useful.</p><div className="mt-3 flex items-center justify-between border-t border-black/20 pt-2 font-mono text-[7px] uppercase tracking-[.15em]"><span>Next.js · Google API</span><span>↗</span></div>
          </Link>
          <div className="pointer-events-none absolute bottom-[10%] left-[7%] font-mono text-[8px] uppercase tracking-[.2em] text-white/45">Product UI / 2025</div>
        </div>
        <div className="mt-4 flex items-center justify-between px-1 font-mono text-[9px] uppercase tracking-[.16em] text-[#777e72] sm:text-[10px] sm:tracking-[.18em]"><span>01 — 03 / Full-stack products</span><span>Scroll to explore ↓</span></div>
      </motion.div>
    </div>

    <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
  </section>
);

export default HeroSection;
