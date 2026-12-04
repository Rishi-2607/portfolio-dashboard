'use client';

import AppImage from '@/components/ui/AppImage';

interface Technology {
  name: string;
  logo: string;
  alt: string;
}

interface TechStackProps {
  technologies: Technology[];
  className?: string;
}

export default function TechStack({ technologies, className = '' }: TechStackProps) {
  return (
    <div className={`min-w-0 rounded-2xl border border-white/10 bg-[#111a1e] p-4 shadow-[0_0_25px_rgba(0,0,0,0.4)] sm:p-6 lg:p-8 ${className}`}>
      <h3 className="text-2xl font-bold text-white mb-6 text-center">
        Technology Stack
      </h3>

      <div className="grid grid-cols-2 gap-4 min-[360px]:grid-cols-3 sm:grid-cols-4 sm:gap-5 md:grid-cols-6 lg:grid-cols-8 lg:gap-6">
        {technologies.map((tech, index) => (
          <div
            key={index}
            className="group flex min-w-0 cursor-pointer flex-col items-center space-y-2"
          >
            <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-white/5 transition-all duration-300 group-hover:border-[#C1FF72]/60 group-hover:shadow-[0_0_15px_rgba(193,255,114,0.35)] sm:h-16 sm:w-16">
              <AppImage
                src={tech.logo}
                alt={tech.alt}
                width={48}
                height={48}
                className="object-contain"
              />
            </div>
            <span className="text-xs text-gray-300 group-hover:text-[#C1FF72] transition-colors duration-200 text-center font-medium">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
