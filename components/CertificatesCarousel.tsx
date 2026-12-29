'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { certificates } from '@/data/certificates';
import { ChevronLeft, ChevronRight, Award, ArrowRight } from 'lucide-react';

export default function CertificatesCarousel() {
    const CARDS_TO_SHOW = 4;
    const AUTO_SLIDE_INTERVAL = 4000;

    const [activeIndex, setActiveIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        if (isHovered) return;

        const timer = setInterval(() => {
            handleNext();
        }, AUTO_SLIDE_INTERVAL);

        return () => clearInterval(timer);
    }, [activeIndex, isHovered]);

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % certificates.length);
    };

    const handlePrev = () => {
        setActiveIndex((prev) => (prev - 1 + certificates.length) % certificates.length);
    };

    const handleDotClick = (index: number) => {
        setActiveIndex(index);
    };

    const getVisibleCertificates = () => {
        const visible = [];
        for (let i = 0; i < CARDS_TO_SHOW; i++) {
            const index = (activeIndex + i) % certificates.length;
            visible.push({ cert: certificates[index], seq: index + 1 });
        }
        return visible;
    };

    return (
        <section className="py-20 relative overflow-hidden">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
                {/* Header */}
                <div className="text-center mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded border border-primary/30 bg-primary/10 font-mono text-[11px] font-bold tracking-widest text-primary uppercase">
                            <Award size={12} />
                            // MODULE_04 :: CREDENTIAL_FEED
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                            Recent <span className="text-[var(--primary)] font-mono">Certifications</span>
                        </h2>
                        <div className="h-1 w-24 bg-[var(--primary)] mx-auto rounded-full mb-4" />
                        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
                            Verified professional credentials.
                        </p>
                    </motion.div>
                </div>

                {/* Carousel Container */}
                <div
                    className="relative"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    {/* Navigation Buttons (Desktop) */}
                    <button
                        onClick={handlePrev}
                        aria-label="Previous certificates"
                        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 z-20 p-2.5 rounded-lg bg-white/90 dark:bg-black/90 border border-gray-200 dark:border-[#00ff41]/40 shadow-lg text-gray-900 dark:text-[#00ff41] hover:border-[var(--primary)] hover:text-[var(--primary)] hover:scale-105 transition-all hidden md:flex cursor-pointer"
                    >
                        <ChevronLeft size={20} />
                    </button>
                    <button
                        onClick={handleNext}
                        aria-label="Next certificates"
                        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 z-20 p-2.5 rounded-lg bg-white/90 dark:bg-black/90 border border-gray-200 dark:border-[#00ff41]/40 shadow-lg text-gray-900 dark:text-[#00ff41] hover:border-[var(--primary)] hover:text-[var(--primary)] hover:scale-105 transition-all hidden md:flex cursor-pointer"
                    >
                        <ChevronRight size={20} />
                    </button>

                    {/* Cards Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <AnimatePresence mode='popLayout'>
                            {getVisibleCertificates().map(({ cert, seq }, i) => (
                                <motion.div
                                    key={`${cert.id}-${activeIndex + i}`}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.3 }}
                                    className="h-full"
                                >
                                    <div className="relative h-full bg-white/85 dark:bg-black/80 backdrop-blur-md border border-primary/30 dark:border-[#00ff41]/30 rounded-xl overflow-hidden shadow-lg hover:-translate-y-1 hover:border-[var(--primary)] hover:bg-primary/5 dark:hover:bg-primary/10 transition-all duration-300 group flex flex-col">
                                        {/* Corner HUD Ticks */}
                                        <span className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-primary dark:border-[#00ff41] group-hover:border-[var(--primary)] z-30 pointer-events-none transition-colors" />
                                        <span className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-primary dark:border-[#00ff41] group-hover:border-[var(--primary)] z-30 pointer-events-none transition-colors" />

                                        {/* Mini Terminal Strip */}
                                        <div className="flex items-center justify-between px-3 py-1.5 bg-gray-100/90 dark:bg-[#051009] border-b border-gray-200 dark:border-[#00ff41]/20 font-mono text-[10px]">
                                            <span className="font-bold text-primary dark:text-[#00ff41]">
                                                CERT_{String(seq).padStart(2, '0')} // {cert.type === 'pdf' ? 'PDF' : 'IMG'}
                                            </span>
                                            <span className="text-cyan-600 dark:text-cyan-400/85 font-bold">
                                                {cert.date}
                                            </span>
                                        </div>

                                        <div className="aspect-[16/9] relative overflow-hidden bg-gray-100 dark:bg-gray-900">
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img
                                                src={cert.image}
                                                alt={cert.title}
                                                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                                            />
                                            <div className="absolute top-2 right-2">
                                                <span className="bg-black/80 border border-[var(--primary)]/50 text-[var(--primary)] font-mono text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                                                    {cert.category}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="p-3.5 flex-1 flex flex-col justify-between">
                                            <div>
                                                <h3 className="font-bold text-sm text-gray-900 dark:text-white line-clamp-1 mb-1 group-hover:text-[var(--primary)] transition-colors">
                                                    {cert.title}
                                                </h3>
                                                <p className="text-[11px] font-mono text-gray-500 dark:text-gray-400 mb-3">
                                                    // {cert.issuer}
                                                </p>
                                            </div>
                                            <Link
                                                href="/certificates"
                                                className="font-mono text-[11px] font-bold flex items-center gap-1 text-[var(--primary)] hover:gap-2 transition-all pt-2 border-t border-gray-100 dark:border-[#00ff41]/15"
                                            >
                                                &gt; INSPECT_KEY <ArrowRight size={12} />
                                            </Link>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {/* Dots Navigation */}
                    <div className="flex justify-center gap-2 mt-8">
                        {certificates.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => handleDotClick(idx)}
                                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${idx === activeIndex
                                    ? 'w-6 bg-[var(--primary)]'
                                    : 'w-2 bg-gray-300 dark:bg-gray-700 hover:bg-[var(--primary)]/50'
                                    }`}
                                aria-label={`Go to slide ${idx + 1}`}
                            />
                        ))}
                    </div>
                </div>

                <div className="text-center mt-10">
                    <Link
                        href="/certificates"
                        className="inline-flex items-center gap-2 px-7 py-2.5 bg-black/90 dark:bg-black border border-primary/50 dark:border-[#00ff41]/50 text-[var(--primary)] dark:text-[#00ff41] hover:bg-[var(--primary)] hover:text-white dark:hover:bg-[#00ff41] dark:hover:text-black rounded-lg font-mono text-xs sm:text-sm font-bold tracking-wider transition-all shadow-lg"
                    >
                        [ ACCESS_FULL_ARCHIVE ] <ArrowRight size={14} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
