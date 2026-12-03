import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import AboutContent from './components/AboutContent';

export const metadata: Metadata = {
  title: 'About',
  description: 'Meet Rishikant Yadav: full-stack developer, his background, working style, and experience.',
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <AboutContent />
    </>
  );
}
