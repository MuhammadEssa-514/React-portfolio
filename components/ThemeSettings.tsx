'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, Moon, Sun, Check, Palette, Type, X } from 'lucide-react';

const COLORS = [
    { name: 'Orange', primary: '#f97316', accent: '#ea580c' },
    { name: 'Blue', primary: '#3b82f6', accent: '#2563eb' },
    { name: 'Green', primary: '#22c55e', accent: '#16a34a' },
    { name: 'Matrix', primary: '#00ff41', accent: '#16a34a' },
    { name: 'Cyber', primary: '#06b6d4', accent: '#0891b2' },
    { name: 'Purple', primary: '#a855f7', accent: '#9333ea' },
    { name: 'Red', primary: '#ef4444', accent: '#dc2626' },
];

const FONTS = [
    { name: 'Sans', label: 'Modern', value: 'var(--font-geist-sans)' },
    { name: 'Serif', label: 'Elegant', value: 'var(--font-playfair)' },
    { name: 'Mono', label: 'Tech', value: 'var(--font-fira)' },
    { name: 'Rounded', label: 'Friendly', value: 'var(--font-nunito)' },
    { name: 'Slab', label: 'Bold', value: 'var(--font-roboto-slab)' },
];

export default function ThemeSettings() {
    const [isOpen, setIsOpen] = useState(false);
    const [isDark, setIsDark] = useState(false);
    const [primaryColor, setPrimaryColor] = useState('#f97316');
    const [currentFont, setCurrentFont] = useState('var(--font-geist-sans)');
    const [cursorStyle, setCursorStyle] = useState('web');
    const menuRef = useRef<HTMLDivElement>(null);

    // Initialize Theme & Color & Font
    useEffect(() => {
        // Theme Logic
        if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            setIsDark(true);
            document.documentElement.classList.add('dark');
        } else {
            setIsDark(false);
            document.documentElement.classList.remove('dark');
        }

        // Color Logic
        const savedPrimary = localStorage.getItem('primaryColor') || '#f97316';
        const savedAccent = localStorage.getItem('accentColor') || '#ea580c';
        setPrimaryColor(savedPrimary);
        document.documentElement.style.setProperty('--primary', savedPrimary);
        document.documentElement.style.setProperty('--accent', savedAccent);

        // Font Logic
        const savedFont = localStorage.getItem('fontStyle') || 'var(--font-geist-sans)';
        setCurrentFont(savedFont);
        document.documentElement.style.setProperty('--font-current', savedFont);

        // Cursor Logic
        const savedCursor = localStorage.getItem('cursorStyle') || 'web';
        setCursorStyle(savedCursor);
        if (savedCursor === 'none') {
            document.documentElement.classList.add('show-native-cursor');
        } else {
            document.documentElement.classList.remove('show-native-cursor');
        }

        // Click Outside Logic
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Toggle Dark Mode
    const toggleTheme = () => {
        if (isDark) {
            document.documentElement.classList.remove('dark');
            localStorage.theme = 'light';
            setIsDark(false);
        } else {
            document.documentElement.classList.add('dark');
            localStorage.theme = 'dark';
            setIsDark(true);
        }
    };

    // Change Primary Color
    const changeColor = (color: typeof COLORS[0]) => {
        setPrimaryColor(color.primary);
        document.documentElement.style.setProperty('--primary', color.primary);
        document.documentElement.style.setProperty('--accent', color.accent);
        localStorage.setItem('primaryColor', color.primary);
        localStorage.setItem('accentColor', color.accent);
        window.dispatchEvent(new Event('theme-change')); // Trigger cursor sync
    };

    // Change Font
    const changeFont = (font: typeof FONTS[0]) => {
        setCurrentFont(font.value);
        document.documentElement.style.setProperty('--font-current', font.value);
        localStorage.setItem('fontStyle', font.value);
        window.dispatchEvent(new Event('theme-change'));
    };

    // Reset to defaults
    const resetDefaults = () => {
        setIsDark(false);
        document.documentElement.classList.remove('dark');
        localStorage.theme = 'light';

        const defColor = COLORS[0];
        setPrimaryColor(defColor.primary);
        document.documentElement.style.setProperty('--primary', defColor.primary);
        document.documentElement.style.setProperty('--accent', defColor.accent);
        localStorage.setItem('primaryColor', defColor.primary);
        localStorage.setItem('accentColor', defColor.accent);

        setCurrentFont(FONTS[0].value);
        document.documentElement.style.setProperty('--font-current', FONTS[0].value);
        localStorage.setItem('fontStyle', FONTS[0].value);

        setCursorStyle('web');
        localStorage.setItem('cursorStyle', 'web');
        document.documentElement.classList.remove('show-native-cursor');

        window.dispatchEvent(new Event('theme-change'));
    };

    // Change Cursor Style
    const changeCursor = (style: string) => {
        setCursorStyle(style);
        localStorage.setItem('cursorStyle', style);

        if (style === 'none') {
            document.documentElement.classList.add('show-native-cursor');
        } else {
            document.documentElement.classList.remove('show-native-cursor');
        }

        window.dispatchEvent(new Event('theme-change'));
    };

    return (
        <div className="relative" ref={menuRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors text-gray-700 dark:text-gray-300"
                aria-label="Theme Settings"
            >
                <Settings className={`w-5 h-5 transition-transform duration-500 ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 12, scale: 0.94 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 12, scale: 0.94 }}
                        transition={{ duration: 0.18 }}
                        className="fixed right-2 top-16 md:absolute md:right-0 md:top-auto md:mt-3 w-[min(296px,calc(100vw-16px))] max-h-[calc(100dvh-140px)] overflow-y-auto vault-scroll bg-[#040b06]/98 backdrop-blur-xl border border-[#00ff41]/45 rounded-xl shadow-[0_0_40px_rgba(0,0,0,0.85),0_0_20px_rgba(0,255,65,0.15)] p-3.5 z-[70] font-mono text-white"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#00ff41]/20">
                            <div>
                                <h3 className="text-xs font-bold text-[#00ff41] tracking-wider uppercase flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#00ff41] animate-pulse" />
                                    SYS_CONFIG
                                </h3>
                                <p className="text-[9px] text-gray-400">Personalize interface</p>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <button
                                    onClick={toggleTheme}
                                    title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-all border border-[#00ff41]/25 cursor-pointer"
                                >
                                    {isDark ? <Sun className="w-3.5 h-3.5 text-orange-400" /> : <Moon className="w-3.5 h-3.5 text-cyan-400" />}
                                </button>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    aria-label="Close settings"
                                    className="p-1.5 rounded-lg bg-white/5 hover:bg-red-500/20 text-gray-400 hover:text-red-400 transition-all border border-white/10 cursor-pointer"
                                >
                                    <X className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>

                        {/* Colors */}
                        <div className="space-y-2 mb-3.5">
                            <h4 className="text-[10px] font-bold text-cyan-400/90 uppercase tracking-wider flex items-center gap-1.5">
                                <Palette className="w-3 h-3" /> Theme Color
                            </h4>
                            <div className="flex items-center justify-between gap-1.5">
                                {COLORS.map((color) => (
                                    <button
                                        key={color.name}
                                        onClick={() => changeColor(color)}
                                        className="w-7 h-7 rounded-full flex items-center justify-center transition-transform hover:scale-110 relative border border-white/20 cursor-pointer shrink-0"
                                        style={{ backgroundColor: color.primary }}
                                        title={color.name}
                                    >
                                        {primaryColor === color.primary && (
                                            <Check className="w-3.5 h-3.5 text-white drop-shadow-md" />
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Typography */}
                        <div className="space-y-2 mb-3.5">
                            <h4 className="text-[10px] font-bold text-cyan-400/90 uppercase tracking-wider flex items-center gap-1.5">
                                <Type className="w-3 h-3" /> Typography
                            </h4>
                            <div className="grid grid-cols-3 gap-1.5">
                                {FONTS.map((font) => (
                                    <button
                                        key={font.name}
                                        onClick={() => changeFont(font)}
                                        className={`px-2 py-1.5 rounded-lg border text-[10px] font-medium transition-all cursor-pointer ${currentFont === font.value
                                            ? 'border-[var(--primary)] bg-[var(--primary)]/15 text-[var(--primary)]'
                                            : 'border-white/10 text-gray-300 hover:border-[var(--primary)]/50'
                                            }`}
                                        style={{ fontFamily: font.value }}
                                    >
                                        {font.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Interactive Cursor */}
                        <div className="space-y-2 pt-2.5 border-t border-[#00ff41]/15">
                            <div className="flex items-center justify-between">
                                <h4 className="text-[10px] font-bold text-cyan-400/90 uppercase tracking-wider">
                                    Interactive Cursor
                                </h4>
                                <span className="px-1.5 py-0.5 rounded bg-[var(--primary)]/15 text-[var(--primary)] text-[8px] font-black uppercase">
                                    ALPHA
                                </span>
                            </div>
                            <div className="grid grid-cols-3 gap-1.5">
                                {['Web', 'Simple', 'Crosshair', 'Arrow', 'Target', 'None'].map((s) => (
                                    <button
                                        key={s}
                                        onClick={() => changeCursor(s.toLowerCase())}
                                        className={`py-1.5 rounded-lg border text-[9px] font-bold tracking-tight transition-all active:scale-95 cursor-pointer ${cursorStyle === s.toLowerCase()
                                            ? 'border-[var(--primary)] bg-[var(--primary)]/15 text-[var(--primary)]'
                                            : 'border-white/10 text-gray-300 hover:border-white/25'
                                            }`}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Footer Actions */}
                        <div className="mt-3.5 pt-2.5 border-t border-[#00ff41]/15 flex gap-2">
                            <button
                                onClick={resetDefaults}
                                className="flex-1 py-1.5 rounded-lg border border-white/10 text-[10px] font-bold text-gray-400 hover:text-white hover:border-white/25 transition-colors cursor-pointer"
                            >
                                RESET
                            </button>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="px-5 py-1.5 rounded-lg bg-[var(--primary)] text-white text-[10px] font-bold hover:opacity-90 transition-opacity cursor-pointer"
                            >
                                DONE
                            </button>
                        </div>

                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
