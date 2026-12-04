import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import PortfolioInteractive from './components/PortfolioInteractive';

export const metadata: Metadata = {
  title: 'Selected Work',
  description:
    'Explore production projects built by Rishikant Yadav, including full-stack Next.js platforms, real-time Socket.io applications, healthcare systems, and enterprise tools.',
};

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-transparent text-white">
      {/* Header */}
      <Header />

      {/* Main */}
      <main className="relative min-w-0 px-3 pb-14 pt-24 sm:px-6 sm:pb-20 sm:pt-28 lg:px-8">
        <div className="max-w-7xl mx-auto">

          {/* Section Heading */}
          <div className="mb-10 text-center sm:mb-16">
            <h1 className="mb-4 text-[clamp(2rem,8vw,3.25rem)] font-extrabold text-white drop-shadow-lg">
              Project Portfolio
            </h1>

            <p className="mx-auto max-w-3xl text-base leading-relaxed text-white/70 sm:text-lg">
              Explore my collection of full-stack and front-end React projects, 
              showcasing UI craftsmanship, technical depth, and measurable business impact.
            </p>

            {/* Accent divider */}
            <div className="mt-6 h-1 w-24 bg-gradient-to-r from-[#C1FF72] to-[#20c997] mx-auto rounded-full shadow-[0_0_12px_rgba(193,255,114,0.4)]"></div>
          </div>

          {/* Interactive Portfolio */}
          <div className="min-w-0 rounded-2xl border border-white/10 bg-[#111a1e]/60 p-3 shadow-xl shadow-black/40 backdrop-blur-md sm:p-6 lg:p-10">
            <PortfolioInteractive />
          </div>
        </div>
      </main>
    </div>
  );
}
