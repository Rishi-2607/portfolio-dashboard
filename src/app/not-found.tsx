'use client';

import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const NotFound = () => {
    return (
        <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-transparent p-4 text-[#f2f3ec]">
            <div className="site-grain absolute inset-0" aria-hidden="true" />
            <div className="relative z-10 max-w-md text-center">
                <div className="flex justify-center mb-6">
                    <div className="relative">
                        <h1 className="text-9xl font-bold text-[#d5ff5f]/20">404</h1>
                    </div>
                </div>

                <h2 className="text-2xl font-medium text-white mb-2">Page Not Found</h2>
                <p className="text-white/65 mb-8">
                    The page you're looking for doesn't exist. Let's get you back!
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        href="/portfolio"
                        className="inline-flex items-center justify-center gap-2 bg-[#d5ff5f] text-[#10130d] px-6 py-3 rounded-lg font-medium hover:bg-[#e1ff8a] transition-colors duration-200"
                    >
                        <Icon name="Squares2X2Icon" size={16} />
                        Browse work
                    </Link>

                    <Link
                        href="/"
                        className="inline-flex items-center justify-center gap-2 border border-white/15 bg-white/5 px-6 py-3 rounded-lg font-medium text-white hover:bg-white/10 transition-colors duration-200"
                    >
                        <Icon name="HomeIcon" size={16} />
                        Back home
                    </Link>
                </div>
            </div>
        </main>
    );
};

export default NotFound;
