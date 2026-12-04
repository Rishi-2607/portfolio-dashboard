import React from 'react';
import '../styles/index.css';
import PulseBeamsBackground from '@/components/common/PulseBeamsBackground';
import Footer from './homepage/components/Footer';

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata = {
  title: {
    default: 'Rishikant Yadav — Full-Stack Developer',
    template: '%s · Rishikant Yadav',
  },
  // Add metadataBase when the production domain is confirmed.
  description:
    'I’m Rishikant Yadav, a full-stack developer building thoughtful, fast web products with React, Next.js, and Node.js.',
  openGraph: {
    title: 'Rishikant Yadav — Full-Stack Developer',
    description: 'Thoughtful, fast web products built with React, Next.js, and Node.js.',
    siteName: 'Rishikant Yadav',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rishikant Yadav — Full-Stack Developer',
    description: 'Thoughtful, fast web products built with React, Next.js, and Node.js.',
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-[#080a0b] text-[#f2f3ec] antialiased">
        <PulseBeamsBackground />
        <div className="relative z-10">
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
