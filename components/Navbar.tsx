'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
    Home, User, Code2, Briefcase, Layout, Mail,
    GraduationCap, MessageSquare, ChevronDown, ChevronLeft, ChevronRight, Star, LogIn, Terminal
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import ThemeSettings from './ThemeSettings';

interface NavItem {
    name: string;
    href: string;
    id: string;
    icon: any;
}

interface NavGroup {
    name: string;
    id: string;
    items?: NavItem[];
    href?: string;
    icon?: any;
}

const navGroups: NavGroup[] = [
    { name: 'Home', href: '/#home', id: 'home', icon: Home },
    { name: 'About', href: '/#about', id: 'about', icon: User },
    {
        name: 'Journey',
        id: 'journey',
        items: [
            { name: 'Education', href: '/#education', id: 'education', icon: GraduationCap },
            { name: 'Experience', href: '/#experience', id: 'experience', icon: Briefcase },
        ]
    },
    {
        name: 'Portfolio',
        id: 'portfolio',
        items: [
            { name: 'Projects', href: '/projects', id: 'projects', icon: Layout },
            { name: 'Certificates', href: '/certificates', id: 'certificates', icon: GraduationCap },
        ]
    },
    { name: 'Skills', href: '/#skills', id: 'skills', icon: Code2 },
    { name: 'Testimonials', href: '/#testimonials', id: 'testimonials', icon: Star },
    { name: 'Contact', href: '/#contact', id: 'contact', icon: Mail },
];

export default function Navbar() {
    const [activeSection, setActiveSection] = useState('home');
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);
    const bottomNavRef = useRef<HTMLDivElement>(null);
    const pathname = usePathname();
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    const updateBottomScroll = () => {
        const el = bottomNavRef.current;
        if (!el) return;
        setCanScrollLeft(el.scrollLeft > 6);
        setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 6);
    };

    const scrollBottomNav = (dir: 'left' | 'right') => {
        const el = bottomNavRef.current;
        if (!el) return;
        el.scrollBy({ left: dir === 'right' ? 140 : -140, behavior: 'smooth' });
    };

    useEffect(() => {
        updateBottomScroll();
        window.addEventListener('resize', updateBottomScroll);
        return () => window.removeEventListener('resize', updateBottomScroll);
    }, []);

    const handleAction = (id: string) => {
        if (id === 'chat') {
            window.dispatchEvent(new CustomEvent('toggle-chatbot'));
        } else if (id === 'whatsapp') {
            window.open('https://wa.me/923555915756', '_blank');
        }
    };

    useEffect(() => {
        if (pathname === '/projects') {
            setActiveSection('projects');
            return;
        }
        if (pathname === '/certificates') {
            setActiveSection('certificates');
            return;
        }

        const handleScroll = () => {
            const sections = ['home', 'about', 'education', 'experience', 'skills', 'testimonials', 'contact'];

            let bestSection = activeSection;
            let minDistance = Infinity;
            const focalPoint = window.innerHeight * 0.25;
            const isDesktop = window.innerWidth >= 768;

            for (const sectionId of sections) {
                const element = document.getElementById(sectionId);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= focalPoint && rect.bottom >= focalPoint) {
                        let topOffset = rect.top;
                        if (isDesktop && sectionId === 'experience') topOffset += 300;

                        const distance = Math.abs(topOffset - focalPoint);
                        if (distance < minDistance) {
                            minDistance = distance;
                            bestSection = sectionId;
                        }
                    }
                }
            }

            if (bestSection !== activeSection) {
                setActiveSection(bestSection);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [pathname, activeSection]);

    const isActive = (item: NavGroup | NavItem): boolean => {
        if ('items' in item && item.items) {
            return item.items.some(sub => isActive(sub));
        }
        if (pathname === '/projects' && item.id === 'projects') return true;
        if (pathname === '/certificates' && item.id === 'certificates') return true;
        if (pathname === '/login') return item.id === 'login';
        if (pathname !== '/projects' && pathname !== '/certificates' && activeSection === item.id) return true;
        return false;
    };

    if (pathname?.startsWith('/vault')) return null;

    return (
        <>
            <nav className="fixed top-0 w-full z-50 border-b border-primary/25 dark:border-[#00ff41]/25 bg-white/85 dark:bg-black/85 backdrop-blur-md transition-colors duration-300">
                <motion.div className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--primary)] origin-left z-50 shadow-[0_0_10px_var(--primary)]" style={{ scaleX }} />

                <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16 md:h-20 gap-2">
                        <div className="flex items-center flex-shrink-0">
                            <Link href="/" className="group flex items-center hover:scale-105 transition-all duration-300 h-full">
                                <div className="h-14 md:h-20 w-24 sm:w-36 lg:w-44 xl:w-52 bg-primary" style={{
                                    WebkitMaskImage: "url('/logo_transparent.png')", maskImage: "url('/logo_transparent.png')",
                                    WebkitMaskSize: "contain", maskSize: "contain", WebkitMaskRepeat: "no-repeat",
                                    maskRepeat: "no-repeat", WebkitMaskPosition: "left", maskPosition: "left"
                                }} />
                            </Link>
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden lg:flex items-center min-w-0">
                            <div className="flex items-center gap-0.5 xl:gap-1 font-mono">
                                {navGroups.map((group) => (
                                    <div
                                        key={group.id}
                                        className="relative"
                                        onMouseEnter={() => group.items && setOpenDropdown(group.id)}
                                        onMouseLeave={() => setOpenDropdown(null)}
                                    >
                                        {group.items ? (
                                            <button className={`relative flex items-center gap-1 px-2.5 xl:px-3 py-1.5 rounded-md text-[11px] xl:text-xs font-bold tracking-wider uppercase transition-all cursor-pointer whitespace-nowrap ${isActive(group)
                                                ? 'text-[var(--primary)] bg-[var(--primary)]/10 border border-[var(--primary)]/40'
                                                : 'border border-transparent text-gray-700 dark:text-gray-300 hover:text-[var(--primary)] hover:border-[var(--primary)]/30 hover:bg-[var(--primary)]/5'
                                                }`}>
                                                {group.name}
                                                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${openDropdown === group.id ? 'rotate-180' : ''}`} />
                                            </button>
                                        ) : (
                                            <Link href={group.href!} className={`relative flex items-center px-2.5 xl:px-3 py-1.5 rounded-md text-[11px] xl:text-xs font-bold tracking-wider uppercase transition-all whitespace-nowrap ${isActive(group)
                                                ? 'text-[var(--primary)] bg-[var(--primary)]/10 border border-[var(--primary)]/40'
                                                : 'border border-transparent text-gray-700 dark:text-gray-300 hover:text-[var(--primary)] hover:border-[var(--primary)]/30 hover:bg-[var(--primary)]/5'
                                                }`}>
                                                {group.name}
                                            </Link>
                                        )}

                                        <AnimatePresence>
                                            {group.items && openDropdown === group.id && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                                    className="absolute top-full left-0 w-52 mt-2 bg-white/95 dark:bg-[#040b06]/95 backdrop-blur-xl border border-primary/30 dark:border-[#00ff41]/35 rounded-xl shadow-[0_0_30px_rgba(0,255,65,0.15)] p-2 z-[60] font-mono overflow-hidden"
                                                >
                                                    <div className="px-2.5 py-1 mb-1 text-[9px] font-bold tracking-widest text-cyan-600 dark:text-cyan-400/80 border-b border-gray-200 dark:border-[#00ff41]/15 uppercase">
                                                        // {group.name}_NODES
                                                    </div>
                                                    {group.items.map((item) => (
                                                        <Link
                                                            key={item.id}
                                                            href={item.href}
                                                            onClick={() => setActiveSection(item.id)}
                                                            className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-bold tracking-wider transition-all ${isActive(item)
                                                                ? 'bg-[var(--primary)]/15 text-[var(--primary)] border border-[var(--primary)]/35'
                                                                : 'hover:bg-gray-100 dark:hover:bg-[#00ff41]/10 text-gray-700 dark:text-gray-300 hover:text-[var(--primary)] border border-transparent'
                                                                }`}
                                                        >
                                                            <item.icon className="w-3.5 h-3.5 shrink-0" />
                                                            <span>&gt; {item.name}</span>
                                                        </Link>
                                                    ))}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ))}
                                <div className="pl-2.5 border-l border-gray-200 dark:border-[#00ff41]/20 ml-1.5 flex items-center gap-1 shrink-0">
                                    <button
                                        onClick={() => window.dispatchEvent(new Event('open-cmd-palette'))}
                                        title="Command Terminal (Ctrl+M)"
                                        aria-label="Open Command Terminal"
                                        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-primary/40 dark:border-[#00ff41]/40 bg-primary/5 dark:bg-[#00ff41]/5 hover:bg-primary/15 dark:hover:bg-[#00ff41]/15 text-primary dark:text-[#00ff41] font-mono text-[11px] font-bold tracking-wider transition-all cursor-pointer whitespace-nowrap"
                                    >
                                        <Terminal className="w-3.5 h-3.5 shrink-0" />
                                        <span>CMD</span>
                                        <span className="hidden xl:inline text-[9px] opacity-75 border border-current/30 px-1 rounded">⌘M</span>
                                    </button>
                                    <ThemeSettings />
                                    <Link
                                        href="/login"
                                        title="Login"
                                        aria-label="Login"
                                        className={`p-2 rounded-lg border transition-all ${pathname === '/login'
                                            ? 'bg-primary/15 border-primary/40 text-primary'
                                            : 'border-transparent hover:border-primary/35 hover:bg-gray-100 dark:hover:bg-[#00ff41]/10 text-gray-700 dark:text-gray-300 hover:text-primary'
                                            }`}
                                    >
                                        <LogIn className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Mobile & Small Desktop Actions */}
                        <div className="flex lg:hidden items-center gap-1 sm:gap-2">
                            <button
                                onClick={() => window.dispatchEvent(new Event('open-cmd-palette'))}
                                title="Command Terminal"
                                aria-label="Open Command Terminal"
                                className="p-1.5 sm:p-2 rounded-lg border border-primary/35 dark:border-[#00ff41]/35 bg-primary/10 dark:bg-[#00ff41]/10 text-primary dark:text-[#00ff41] hover:bg-primary/20 transition-colors"
                            >
                                <Terminal className="w-4 h-4 sm:w-5 sm:h-5" />
                            </button>
                            <button onClick={() => handleAction('whatsapp')} className="p-1.5 sm:p-2 rounded-lg border border-green-500/35 bg-green-500/10 text-green-500 hover:bg-green-500/20 transition-colors">
                                <FaWhatsapp className="w-4 h-4 sm:w-5 sm:h-5" />
                            </button>
                            <button onClick={() => handleAction('chat')} className="p-1.5 sm:p-2 rounded-lg border border-primary/35 bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                                <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />
                            </button>
                            <Link
                                href="/login"
                                title="Login"
                                aria-label="Login"
                                className={`p-1.5 sm:p-2 rounded-lg border transition-colors ${pathname === '/login'
                                    ? 'border-primary/50 bg-primary/15 text-primary'
                                    : 'border-gray-200 dark:border-white/10 hover:border-primary/35 text-gray-700 dark:text-gray-300 hover:text-primary'
                                    }`}
                            >
                                <LogIn className="w-4 h-4 sm:w-5 sm:h-5" />
                            </Link>
                            <ThemeSettings />
                        </div>
                    </div>
                </div>
            </nav>

            {/* Mobile Bottom Navigation (Hacker Cyber HUD Dock) */}
            <nav className="fixed bottom-2 left-2 right-2 z-50 lg:hidden pb-[safe-area-inset-bottom]">
                <div className="relative bg-[#030905]/95 backdrop-blur-2xl border border-[var(--primary)]/45 rounded-2xl shadow-[0_0_30px_rgba(0,0,0,0.85),0_0_18px_rgba(0,255,65,0.12)] px-2 py-1.5 overflow-hidden">
                    {/* Corner HUD Ticks */}
                    <span className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[var(--primary)] pointer-events-none z-20" />
                    <span className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[var(--primary)] pointer-events-none z-20" />
                    <span className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[var(--primary)] pointer-events-none z-20" />
                    <span className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[var(--primary)] pointer-events-none z-20" />

                    <div className="flex items-center gap-1">
                        {/* Left Scroll Arrow */}
                        <button
                            type="button"
                            onClick={() => scrollBottomNav('left')}
                            disabled={!canScrollLeft}
                            aria-label="Scroll menu left"
                            className={`shrink-0 p-1 rounded-lg border transition-all ${canScrollLeft
                                ? 'border-[var(--primary)]/50 bg-[var(--primary)]/15 text-[var(--primary)] cursor-pointer hover:bg-[var(--primary)]/25'
                                : 'border-white/10 bg-white/[0.02] text-gray-600 opacity-40 cursor-default'
                                }`}
                        >
                            <ChevronLeft className={`w-3.5 h-3.5 ${canScrollLeft ? 'animate-pulse' : ''}`} />
                        </button>

                        <div
                            ref={bottomNavRef}
                            onScroll={updateBottomScroll}
                            className="flex-1 min-w-0 overflow-x-auto scrollbar-hide flex items-center gap-1.5 justify-start font-mono"
                        >
                            {navGroups.flatMap((g): (NavItem | NavGroup)[] => g.items ? g.items : [g]).map((item) => {
                                const Icon = item.icon;
                                const active = isActive(item);
                                return (
                                    <Link key={item.id} href={item.href!} onClick={() => setActiveSection(item.id)} className="flex-shrink-0">
                                        <motion.div
                                            whileTap={{ scale: 0.92 }}
                                            className={`relative flex flex-col items-center justify-center gap-0.5 px-2 py-1 rounded-lg border transition-all min-w-[50px] ${active
                                                ? 'border-[var(--primary)]/70 bg-[var(--primary)]/15 text-[var(--primary)] shadow-[0_0_10px_rgba(0,255,65,0.2)]'
                                                : 'border-white/5 bg-white/[0.03] text-gray-400 hover:text-[var(--primary)] hover:border-[var(--primary)]/30'
                                                }`}
                                        >
                                            <Icon className="w-3.5 h-3.5" />
                                            <span className="text-[8px] font-bold uppercase tracking-wider leading-tight">
                                                {item.name}
                                            </span>
                                            {active && (
                                                <motion.div
                                                    layoutId="bottomNav"
                                                    className="w-4 h-[2px] rounded-full bg-[var(--primary)] shadow-[0_0_6px_var(--primary)]"
                                                />
                                            )}
                                        </motion.div>
                                    </Link>
                                );
                            })}
                        </div>

                        {/* Right Scroll Arrow */}
                        <button
                            type="button"
                            onClick={() => scrollBottomNav('right')}
                            disabled={!canScrollRight}
                            aria-label="Scroll menu right"
                            className={`shrink-0 p-1 rounded-lg border transition-all ${canScrollRight
                                ? 'border-[var(--primary)]/50 bg-[var(--primary)]/15 text-[var(--primary)] cursor-pointer hover:bg-[var(--primary)]/25'
                                : 'border-white/10 bg-white/[0.02] text-gray-600 opacity-40 cursor-default'
                                }`}
                        >
                            <ChevronRight className={`w-3.5 h-3.5 ${canScrollRight ? 'animate-pulse' : ''}`} />
                        </button>
                    </div>
                </div>
            </nav>
        </>
    );
}
