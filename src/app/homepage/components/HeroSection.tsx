'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import portfolioPortrait from '@/app/Portfoimg.png';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Icon from '@/components/ui/AppIcon';

const greetings = ['Hello', 'नमस्ते', 'Hola', 'Bonjour', 'Ciao', 'こんにちは', 'مرحبا'];

function Greeting() {
  const [greetingIndex, setGreetingIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion() ?? false;

  useEffect(() => {
    const interval = window.setInterval(() => {
      setGreetingIndex((index) => (index + 1) % greetings.length);
    }, 2400);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <p aria-label="Hello, I’m Rishikant" className="mb-5 flex min-h-4 items-center gap-2 font-mono text-[10px] uppercase tracking-[.2em] text-[#a5d6a7] sm:text-xs sm:tracking-[.26em]">
      <span className="relative inline-grid min-w-[4.5em] place-items-start overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={greetingIndex}
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8, filter: 'blur(5px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, filter: 'blur(5px)' }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: 'easeOut' }}
            className="col-start-1 row-start-1 whitespace-nowrap"
          >
            {greetings[greetingIndex]}
          </motion.span>
        </AnimatePresence>
      </span>
      <span aria-hidden="true">I&apos;m Rishikant</span>
    </p>
  );
}

const developerTitle = 'developer';
const HeroSection = () => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [typingCycle, setTypingCycle] = useState(0);
  const heroGridRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const alignPortraitBottomRef = useRef<() => void>(() => {});
  const [portraitOffset, setPortraitOffset] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const interval = window.setInterval(() => {
      setTypingCycle((cycle) => cycle + 1);
    }, 5600);

    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  useLayoutEffect(() => {
    const grid = heroGridRef.current;
    const heading = headingRef.current;
    const portrait = portraitRef.current;
    if (!grid || !heading || !portrait) return;

    const alignPortraitBottom = () => {
      if (window.innerWidth < 1024) {
        setPortraitOffset(0);
        return;
      }
      const gridTop = grid.getBoundingClientRect().top;
      const developerLine = heading.querySelector<HTMLElement>('[data-developer-line]');
      if (!developerLine) return;
      const developerBottom = developerLine.getBoundingClientRect().bottom - gridTop;
      const currentMargin = Number.parseFloat(portrait.style.marginTop) || 0;
      const portraitBottom = portrait.getBoundingClientRect().bottom - gridTop - currentMargin;
      setPortraitOffset(Math.round(developerBottom - portraitBottom));
    };

    alignPortraitBottomRef.current = alignPortraitBottom;
    alignPortraitBottom();
    const observer = new ResizeObserver(alignPortraitBottom);
    observer.observe(grid);
    observer.observe(heading);
    observer.observe(portrait);
    window.addEventListener('resize', alignPortraitBottom);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', alignPortraitBottom);
      alignPortraitBottomRef.current = () => {};
    };
  }, []);

  return (
  <section className="relative overflow-hidden bg-transparent px-5 pb-16 pt-24 sm:px-8 sm:pt-28 lg:min-h-[calc(100svh-4rem)] lg:px-12 lg:pb-12">
    <div className="site-grain absolute inset-0" aria-hidden="true" />

    <div ref={heroGridRef} className="relative mx-auto grid max-w-[1440px] items-center gap-10 lg:min-h-[calc(100svh-8rem)] lg:grid-cols-[1.15fr_.85fr] lg:items-start lg:gap-8">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} onAnimationComplete={() => alignPortraitBottomRef.current()} transition={{ duration: .7, ease: [.22, 1, .36, 1] }} className="relative z-10">
        <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-[11px] uppercase tracking-[.2em] text-[#c8cec0]">
          <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d5ff5f] opacity-50" /><span className="relative inline-flex h-2 w-2 rounded-full bg-[#d5ff5f]" /></span>
            India
        </div>

        <Greeting />
        <h1 ref={headingRef} className="max-w-4xl font-[var(--font-display)] text-[clamp(2.7rem,10vw,8.8rem)] font-semibold uppercase leading-[.84] tracking-[-.075em] text-[#f2f3ec]">
          <span className="block overflow-hidden pb-[.07em]">
            <motion.span
              initial={prefersReducedMotion ? false : { y: '112%', opacity: 0, filter: 'blur(10px)' }}
              animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
              transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.85, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="block text-[#f2f3ec]"
            >
              Full-stack
            </motion.span>
          </span>
          <span data-developer-line className="relative block w-max max-w-full whitespace-nowrap overflow-hidden pb-[.07em] text-[#a5d6a7]">
            <motion.span
              aria-label={developerTitle}
              className="hero-aurora-text hero-aurora-lime block"
            >
              {developerTitle.split('').map((letter, index) => (
                <motion.span
                  key={`${typingCycle}-${letter}-${index}`}
                  aria-hidden="true"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: '0.55em', filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: '0em', filter: 'blur(0px)' }}
                  transition={prefersReducedMotion ? { duration: 0 } : {
                    duration: 0.48,
                    delay: 0.42 + index * 0.13,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block"
                >
                  {letter}
                </motion.span>
              ))}
              {!prefersReducedMotion && (
                <motion.span
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 1, 0] }}
                  transition={{ duration: 0.8, delay: 1.5, times: [0, 0.1, 0.7, 1], repeat: Infinity, repeatDelay: 3.2 }}
                  className="ml-[.04em] inline-block h-[.66em] w-[.045em] translate-y-[.02em] bg-[#a5d6a7] align-baseline shadow-[0_0_18px_rgba(165,214,167,.5)]"
                />
              )}
            </motion.span>
          </span>
        </h1>

        <div className="mt-7 flex flex-col gap-6 border-l border-[#d5ff5f]/50 pl-4 sm:mt-9 sm:flex-row sm:items-end sm:justify-between sm:gap-8 sm:pl-5 xl:gap-12">
          <p className="max-w-md text-sm leading-6 text-[#a3a79e] sm:text-base sm:leading-7 xl:text-lg">
            I build web products from the first interaction to the systems behind them&mdash;thoughtful interfaces, dependable APIs, and the details that make them feel right.
          </p>
        </div>

        <div className="mt-9 grid max-w-xl grid-cols-3 border-y border-white/10 py-4 sm:mt-12 sm:py-5">
          <div><p className="font-mono text-xl text-[#f2f3ec] sm:text-2xl">01<span className="text-[#d5ff5f]">+</span></p><p className="hero-metrics-label mt-1 text-[9px] uppercase tracking-[.12em] text-[#858b80] sm:text-[10px] sm:tracking-[.14em]">Year in production</p></div>
          <div className="border-l border-white/10 pl-3 sm:pl-5"><p className="font-mono text-xl text-[#f2f3ec] sm:text-2xl">17<span className="text-[#d5ff5f]">%</span></p><p className="hero-metrics-label mt-1 text-[9px] uppercase tracking-[.12em] text-[#858b80] sm:text-[10px] sm:tracking-[.14em]">Fewer page errors</p></div>
          <div className="border-l border-white/10 pl-3 sm:pl-5"><p className="font-mono text-xl text-[#f2f3ec] sm:text-2xl">MERN</p><p className="hero-metrics-label mt-1 text-[9px] uppercase tracking-[.12em] text-[#858b80] sm:text-[10px] sm:tracking-[.14em]">Core stack</p></div>
        </div>
      </motion.div>

      <div className="relative ml-auto w-full max-w-[590px] lg:-mr-12 lg:w-[calc(100%+1rem)] lg:max-w-[540px] lg:justify-self-end">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: 88, y: 12, scale: 0.96, rotate: 1.25 }}
          animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
          transition={prefersReducedMotion
            ? { duration: 0 }
            : { type: 'spring', stiffness: 58, damping: 17, mass: 0.85, delay: 0.12 }}
          onAnimationComplete={() => alignPortraitBottomRef.current()}
          ref={portraitRef}
          style={{ marginTop: portraitOffset }}
          className="relative lg:h-[min(60svh,37rem)] lg:self-start"
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -6, 0], scale: [1, 1.008, 1] }}
            transition={prefersReducedMotion ? undefined : { duration: 6.5, delay: 1.1, repeat: Infinity, ease: 'easeInOut' }}
            className="will-change-transform"
          >
            <Image
              src={portfolioPortrait}
              alt="Portrait of Rishikant Yadav"
              priority
              sizes="(max-width: 1024px) 90vw, 540px"
              className="hero-portrait-mask h-auto max-h-[72svh] w-full object-contain object-center lg:h-[min(60svh,37rem)] lg:max-h-none lg:object-cover"
            />
          </motion.div>
        </motion.div>

        <div className="mt-5 flex flex-wrap justify-center gap-2.5 sm:gap-3 lg:mt-4 lg:justify-end">
          <Link href="/portfolio" className="group inline-flex items-center gap-2 rounded-full bg-[#d5ff5f] px-4 py-3 text-xs font-semibold text-[#10130d] transition-transform hover:-translate-y-1 sm:gap-3 sm:px-6 sm:py-3.5 sm:text-sm">
            Explore work <Icon name="ArrowRightIcon" size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-3 text-xs text-[#e8eadf] transition-colors hover:border-[#d5ff5f]/60 hover:text-[#d5ff5f] sm:px-6 sm:py-3.5 sm:text-sm">Let&apos;s talk</Link>
        </div>
      </div>
    </div>

    <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
  </section>
  );
};

export default HeroSection;
