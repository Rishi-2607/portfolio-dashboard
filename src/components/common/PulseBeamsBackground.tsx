'use client';

import { motion, useReducedMotion } from 'framer-motion';

const beamPaths = [
  { d: 'M0 150H300Q320 150 320 170V270Q320 290 340 290H570Q590 290 590 310V356', color: '#D5FF5F', duration: 4.2, delay: 0 },
  { d: 'M1200 125H970V235Q970 255 950 255H700Q680 255 680 275V356', color: '#A5D6A7', duration: 4.8, delay: 0.8 },
  { d: 'M0 580H205V485Q205 465 225 465H535Q555 465 555 445V365', color: '#D5FF5F', duration: 4.5, delay: 1.4 },
  { d: 'M1200 590H1010V495Q1010 475 990 475H745Q725 475 725 455V365', color: '#A5D6A7', duration: 5.1, delay: 0.4 },
  { d: 'M390 0V130Q390 150 410 150H575Q595 150 595 170V350', color: '#D5FF5F', duration: 4.6, delay: 1.1 },
  { d: 'M850 0V115Q850 135 830 135H725Q705 135 705 155V350', color: '#A5D6A7', duration: 5.3, delay: 1.8 },
];

export default function PulseBeamsBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-70" aria-hidden="true">
      <svg className="h-full w-full" viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice" fill="none">
        <defs>
          <filter id="site-beam-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <radialGradient id="site-beam-center">
            <stop stopColor="#D5FF5F" stopOpacity=".12" />
            <stop offset="1" stopColor="#D5FF5F" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="650" cy="360" r="230" fill="url(#site-beam-center)" />
        {beamPaths.map((beam) => (
          <g key={beam.d}>
            <path d={beam.d} stroke={beam.color} strokeOpacity=".1" strokeWidth="1" />
            <motion.path
              d={beam.d}
              pathLength={1}
              stroke={beam.color}
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray=".018 .982"
              filter="url(#site-beam-glow)"
              initial={{ strokeDashoffset: 0, opacity: 0 }}
              animate={reduceMotion ? { strokeDashoffset: 0, opacity: 0.42 } : { strokeDashoffset: [0, -1], opacity: [0.12, 0.62, 0.12] }}
              transition={reduceMotion ? { duration: 0 } : { duration: beam.duration, delay: beam.delay, repeat: Infinity, ease: 'linear' }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
