'use client';

interface ClientLogosProps {
  isHydrated: boolean;
}

const ClientLogos = ({ isHydrated }: ClientLogosProps) => {
  const ecosystem = [
    { id: 1, name: "Girl Power Talk", role: "React Developer", type: "Company" },
    { id: 2, name: "Next.js", role: "App Router & SSR", type: "Framework" },
    { id: 3, name: "React.js", role: "Component Architecture", type: "Library" },
    { id: 4, name: "CodSoft", role: "Software Dev Intern", type: "Company" },
    { id: 5, name: "Node.js & Express", role: "RESTful APIs", type: "Backend" },
    { id: 6, name: "MongoDB Atlas", role: "Cloud Database", type: "Database" },
    { id: 7, name: "Socket.io", role: "WebSockets & Real-Time", type: "Protocol" },
    { id: 8, name: "Tailwind CSS", role: "Modern UI Engineering", type: "Styling" },
  ];

  return (
    <section className="relative overflow-hidden border-y border-white/[0.08] bg-transparent py-14">
      {/* Side gradient fades */}
      <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-12 bg-gradient-to-r from-[#080a0b]/70 to-transparent sm:w-28" />
      <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-12 bg-gradient-to-l from-[#080a0b]/70 to-transparent sm:w-28" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-9">
          <p className="text-xs font-mono font-medium text-[#C1FF72] uppercase tracking-widest mb-1.5">
            Experience & Core Ecosystem
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Organizations & Primary Production Technologies
          </h2>
        </div>

        {/* Ticker stream */}
        <div className="relative left-1/2 w-screen max-w-none -translate-x-1/2 overflow-hidden py-2">
          <div className={`flex w-max items-center ${isHydrated ? 'ecosystem-marquee' : ''}`}>
            {[0, 1].map((group) => (
              <div key={group} aria-hidden={group === 1} className="flex shrink-0 gap-4 pr-4">
                {ecosystem.map((item) => (
                  <div
                    key={`${group}-${item.id}`}
                    className="group flex min-w-0 shrink-0 items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#111a1e]/90 px-4 py-3.5 transition-colors duration-200 hover:border-[#C1FF72]/40 hover:bg-[#182428]"
                    style={{ flexBasis: 'clamp(220px, calc((100vw - 9rem) / 4), 380px)' }}
                  >
                    <div className="min-w-0">
                      <div className="break-words text-sm font-semibold text-[#f4f8fa] transition-colors group-hover:text-[#C1FF72]">
                        {item.name}
                      </div>
                      <div className="break-words text-[11px] font-mono text-[#797f82]">
                        {item.role}
                      </div>
                    </div>
                    <span className="shrink-0 rounded border border-[#C1FF72]/20 bg-[#C1FF72]/10 px-2 py-0.5 text-[10px] font-mono text-[#C1FF72]">
                      {item.type}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Realistic Verified Highlights */}
        <div className="text-center mt-10">
          <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-center gap-5 rounded-2xl border border-white/[0.08] bg-[#111a1e]/80 px-4 py-4 sm:gap-10 sm:px-6 sm:py-3">
            <div className="text-center">
              <div className="text-lg font-bold font-mono text-white">Full-Stack</div>
              <div className="text-[11px] text-[#797f82]">MERN & Next.js Focus</div>
            </div>
            <div className="h-6 w-px bg-white/[0.08] hidden sm:block" />
            <div className="text-center">
              <div className="break-words text-base font-bold font-mono text-[#C1FF72] sm:text-lg">Girl Power Talk</div>
              <div className="text-[11px] text-[#797f82]">Active Full-Time Role</div>
            </div>
            <div className="h-6 w-px bg-white/[0.08] hidden sm:block" />
            <div className="text-center">
              <div className="text-lg font-bold font-mono text-[#20c997]">BBDITM 2024</div>
              <div className="text-[11px] text-[#797f82]">B.Tech Computer Science</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientLogos;
