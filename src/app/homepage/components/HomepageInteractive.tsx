import Header from '@/components/common/Header';
import HeroSection from './HeroSection';
import ClientLogos from './ClientLogos';
import SkillsShowcase from './SkillsShowcase';
import TestimonialsSection from './TestimonialsSection';
import CTASection from './CTASection';

const HomepageInteractive = () => {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ClientLogos />
        <SkillsShowcase />
        <TestimonialsSection />
        <CTASection />
      </main>
    </>
  );
};

export default HomepageInteractive;
