import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import ContactInfo from './components/ContactInfo';
import ContactFormClient from './components/ContactFormClient';
import QuickActions from './components/QuickActions';
import FAQSection from './components/FAQSection';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Rishikant Yadav to discuss full-stack web applications, React component engineering, REST API integrations, or collaboration opportunities.',
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-transparent pt-16">
        <div className="w-full px-3 py-10 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-10 text-center sm:mb-16">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-[#111a1e] border border-[#C1FF72]/30 rounded-full shadow-sm mb-4">
                <span className="text-xs font-mono font-medium text-[#C1FF72]">Get in Touch</span>
              </div>
              <h1 className="mb-4 text-[clamp(2rem,8vw,3.25rem)] font-extrabold leading-tight text-white">
                Let&apos;s Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C1FF72] via-[#daffaa] to-[#20c997]">Together</span>
              </h1>
              <p className="mx-auto max-w-2xl text-base leading-7 text-gray-400 sm:text-lg">
                Ready to build scalable web applications with MERN and Next.js?
              Reach out by email to start the conversation. The form prepares a message in your email app so you can review it before sending.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
              <div className="lg:col-span-2">
                <ContactFormClient />
              </div>
              <div className="space-y-8">
                <ContactInfo />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
              <QuickActions />
              <FAQSection />
            </div>

            <div className="rounded-2xl border border-[#C1FF72]/30 bg-[#182428] p-5 text-center shadow-[0_0_35px_rgba(193,255,114,0.15)] sm:p-8 md:p-12">
              <h2 className="mb-4 text-2xl font-bold text-white sm:text-3xl">
                Ready to Start Your Project?
              </h2>
              <p className="mx-auto mb-8 max-w-2xl text-base leading-7 text-gray-300 sm:text-lg">
                Let&apos;s discuss how clean code, responsive design, and production-tested full-stack engineering can elevate your web platform.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="#contact-form"
                  className="w-full rounded-xl bg-[#C1FF72] px-5 py-3.5 font-bold text-[#090e11] shadow-lg shadow-[#C1FF72]/20 transition-all duration-200 ease-out hover:bg-[#d4ff8f] hover:-translate-y-0.5 sm:w-auto sm:px-8 sm:py-4"
                >
                  Submit Project Inquiry
                </a>
                <a
                  href="mailto:rishikyadav2607@gmail.com"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 font-bold text-white transition-all duration-200 hover:border-[#C1FF72]/50 hover:bg-white/10 sm:w-auto sm:px-8 sm:py-4"
                >
                  Email Directly
                </a>
              </div>
            </div>
          </div>
        </div>

      </main>
    </>
  );
}
