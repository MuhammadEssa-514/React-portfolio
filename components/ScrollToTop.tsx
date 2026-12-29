'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTop() {
    const pathname = usePathname();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.pageYOffset > 500) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    if (pathname?.startsWith('/vault')) return null;

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.button
                    initial={{ opacity: 0, scale: 0.5, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.5, y: 20 }}
                    onClick={scrollToTop}
                    className="fixed bottom-28 left-2 lg:bottom-12 lg:left-3 z-[60] p-2.5 rounded-lg bg-black/85 border border-[var(--primary)]/60 text-[var(--primary)] shadow-lg hover:bg-[var(--primary)] hover:text-white transition-all active:scale-95 group cursor-pointer"
                    aria-label="Scroll to top"
                >
                    <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform duration-300" />

                    {/* Tooltip */}
                    <span className="absolute left-12 top-1/2 -translate-y-1/2 px-2 py-1 bg-black border border-[var(--primary)]/40 text-[var(--primary)] font-mono text-[9px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                        [ TOP // 0x00 ]
                    </span>
                </motion.button>
            )}
        </AnimatePresence>
    );
}
