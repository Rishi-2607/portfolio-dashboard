'use client';

import { useId, useState } from 'react';
import type { PointerEvent } from 'react';
import { motion, useMotionValue, useReducedMotion } from 'framer-motion';

interface FooterWordmarkProps {
  text: string;
  className?: string;
}

export default function FooterWordmark({ text, className = '' }: FooterWordmarkProps) {
  const id = useId().replace(/:/g, '');
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const maskX = useMotionValue(400);
  const maskY = useMotionValue(68);
  const fontSize = Math.min(154, 790 / (text.length * 0.72));

  const moveReveal = (event: PointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    maskX.set(((event.clientX - rect.left) / rect.width) * 800);
    maskY.set(((event.clientY - rect.top) / rect.height) * 136);
  };

  return (
    <svg
      viewBox="0 0 800 136"
      preserveAspectRatio="xMidYMid meet"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onPointerMove={moveReveal}
      className={`select-none ${className}`}
      style={{
        pointerEvents: 'all',
        maskImage: 'linear-gradient(to bottom, transparent 0%, #000 10%, #000 72%, rgba(0, 0, 0, .4) 96%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 10%, #000 72%, rgba(0, 0, 0, .4) 96%, transparent 100%)',
      }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-lime`} x1="0" y1="0" x2="800" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#D9FFA3" />
          <stop offset=".5" stopColor="#C1FF72" />
          <stop offset="1" stopColor="#72C61B" />
        </linearGradient>
        <motion.radialGradient
          id={`${id}-reveal`}
          gradientUnits="userSpaceOnUse"
          r="250"
          cx={maskX}
          cy={maskY}
        >
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </motion.radialGradient>
        <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse">
          <rect width="800" height="136" fill={`url(#${id}-reveal)`} />
        </mask>
      </defs>

      <motion.text
        x="0"
        y="66%"
        textAnchor="start"
        dominantBaseline="middle"
        fill="none"
        stroke="#f2f3ec"
        strokeWidth=".8"
        strokeDasharray="1500"
        initial={reduceMotion ? false : { strokeDashoffset: 1500 }}
        animate={{ strokeDashoffset: 0 }}
        transition={{ duration: reduceMotion ? 0 : 2.4, ease: 'easeInOut' }}
        style={{ fontFamily: 'EP Stellari, sans-serif', fontSize, fontWeight: 400, opacity: 0.58 }}
      >
        {text}
      </motion.text>

      <text
        x="0"
        y="66%"
        textAnchor="start"
        dominantBaseline="middle"
        fill="none"
        stroke={`url(#${id}-lime)`}
        strokeWidth="1.25"
        mask={`url(#${id}-mask)`}
        style={{ fontFamily: 'EP Stellari, sans-serif', fontSize, fontWeight: 400, opacity: hovered ? 1 : 0 }}
      >
        {text}
      </text>
    </svg>
  );
}
