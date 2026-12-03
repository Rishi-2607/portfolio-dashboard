'use client';

import { useId } from 'react';

interface RishikantMarkProps {
  className?: string;
}

export default function RishikantMark({ className = '' }: RishikantMarkProps) {
  const id = useId().replace(/:/g, '');
  const limeGradient = `${id}-rLimeGradient`;
  const ambientGlow = `${id}-rAmbientGlow`;
  const outerGlow = `${id}-rOuterGlow`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 512 512"
      width="512"
      height="512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id={limeGradient} x1="133" y1="118" x2="377" y2="394" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D9FFA3" />
          <stop offset="45%" stopColor="#C1FF72" />
          <stop offset="100%" stopColor="#72C61B" />
        </linearGradient>
        <radialGradient id={ambientGlow} cx="50%" cy="50%" r="48%" fx="50%" fy="50%">
          <stop offset="0%" stopColor="#C1FF72" stopOpacity="0.36" />
          <stop offset="45%" stopColor="#C1FF72" stopOpacity="0.15" />
          <stop offset="78%" stopColor="#C1FF72" stopOpacity="0.03" />
          <stop offset="100%" stopColor="#181818" stopOpacity="0" />
        </radialGradient>
        <filter id={outerGlow} x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="14" result="blur" />
          <feFlood floodColor="#C1FF72" floodOpacity="0.3" result="color" />
          <feComposite in="color" in2="blur" operator="in" result="glow" />
          <feMerge>
            <feMergeNode in="glow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="512" height="512" fill="#181818" />
      <circle cx="256" cy="256" r="245" fill={`url(#${ambientGlow})`} />
      <g fill={`url(#${limeGradient})`} filter={`url(#${outerGlow})`}>
        <polygon points="133,134 190,191 190,337 133,394" />
        <polygon points="134,118 312,118 355,161 355,241 312,284 244,284 200,229 299,229 299,174 190,174" />
        <polygon points="244,284 299,296 377,394 304,394" />
      </g>
    </svg>
  );
}
