'use client';

import { Github, Linkedin, Twitter, Terminal, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="border-t border-primary/25 dark:border-[#00ff41]/25 bg-white/80 dark:bg-black/90 backdrop-blur-md pt-10 pb-24 lg:pb-10 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Top Terminal Status Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-8 border-b border-gray-200 dark:border-[#00ff41]/20 font-mono text-[10px] sm:text-xs">
                    <span className="flex items-center gap-2 text-primary dark:text-[#00ff41] font-bold">
                        <span className="w-2 h-2 rounded-full bg-[#00ff41] animate-pulse" />
                        SYS_FOOTER // NODE_0x05
                    </span>
                    <div className="flex items-center gap-4">
                        <span className="hidden sm:inline text-cyan-600 dark:text-cyan-400/85 font-bold">
                            UPTIME: 99.9%
                        </span>
                        <button
                            type="button"
                            onClick={() => window.dispatchEvent(new Event('open-cmd-palette'))}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-primary/30 dark:border-[#00ff41]/30 text-gray-700 dark:text-[#00ff41] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors cursor-pointer"
                        >
                            <Terminal size={11} />
                            <span>CTRL+M</span>
                        </button>
                    </div>
                </div>

                {/* Main 3-Column Footer Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                    {/* Brand / Operator */}
                    <div>
                        <Link
                            href="/"
                            className="text-xl font-black font-mono tracking-wider text-[var(--primary)] hover:opacity-90 transition-opacity"
                        >
                            MUHAMMAD_ESSA
                        </Link>
                        <p className="text-[11px] font-mono text-cyan-600 dark:text-cyan-400/85 mt-1">
                            // FRONTEND_ARCHITECT &amp; UI_ENGINEER
                        </p>
                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-3 max-w-xs leading-relaxed">
                            Crafting digital experiences with code and creativity.
                        </p>
                    </div>

                    {/* Quick Navigation */}
                    <div className="font-mono">
                        <h4 className="text-xs font-bold tracking-widest uppercase text-gray-900 dark:text-[#00ff41] mb-3">
                            // QUICK_ROUTES
                        </h4>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                            {[
                                { label: '> HOME', href: '/#home' },
                                { label: '> ABOUT', href: '/#about' },
                                { label: '> PROJECTS', href: '/projects' },
                                { label: '> CERTS', href: '/certificates' },
                                { label: '> SKILLS', href: '/#skills' },
                                { label: '> CONTACT', href: '/#contact' },
                            ].map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="text-gray-600 dark:text-gray-400 hover:text-[var(--primary)] transition-colors"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Social Nodes */}
                    <div className="md:text-right">
                        <h4 className="font-mono text-xs font-bold tracking-widest uppercase text-gray-900 dark:text-[#00ff41] mb-3">
                            // SOCIAL_NODES
                        </h4>
                        <div className="flex md:justify-end gap-3">
                            <a
                                href="https://github.com/muhammadessa-514"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                                className="w-10 h-10 rounded-lg border border-gray-200 dark:border-[#00ff41]/30 bg-gray-50 dark:bg-black/80 flex items-center justify-center text-gray-600 dark:text-[#00ff41] hover:border-[var(--primary)] hover:text-[var(--primary)] hover:-translate-y-0.5 transition-all"
                            >
                                <Github className="w-4 h-4" />
                            </a>
                            <a
                                href="https://linkedin.com/in/muhammadessa"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="w-10 h-10 rounded-lg border border-gray-200 dark:border-[#00ff41]/30 bg-gray-50 dark:bg-black/80 flex items-center justify-center text-gray-600 dark:text-[#00ff41] hover:border-[var(--primary)] hover:text-[var(--primary)] hover:-translate-y-0.5 transition-all"
                            >
                                <Linkedin className="w-4 h-4" />
                            </a>
                            <a
                                href="#"
                                aria-label="Twitter"
                                className="w-10 h-10 rounded-lg border border-gray-200 dark:border-[#00ff41]/30 bg-gray-50 dark:bg-black/80 flex items-center justify-center text-gray-600 dark:text-[#00ff41] hover:border-[var(--primary)] hover:text-[var(--primary)] hover:-translate-y-0.5 transition-all"
                            >
                                <Twitter className="w-4 h-4" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Copyright Strip */}
                <div className="mt-8 pt-6 border-t border-gray-200 dark:border-[#00ff41]/15 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[11px] text-gray-500 dark:text-gray-400">
                    <span>
                        &copy; {new Date().getFullYear()} MUHAMMAD_ESSA // ALL_RIGHTS_RESERVED
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-primary dark:text-[#00ff41]/80">
                        <ShieldCheck size={12} />
                        ENCRYPTED_PORTFOLIO // v2.0
                    </span>
                </div>
            </div>
        </footer>
    );
}
