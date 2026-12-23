'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, ArrowRight, X, Shield, Cpu, FolderGit2, Award, FileText, Mail, Sparkles, Radio } from 'lucide-react';

interface CommandItem {
    cmd: string;
    label: string;
    description: string;
    icon: React.ComponentType<{ className?: string; size?: number }>;
    action: () => void;
}

export default function CommandPalette() {
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [selectedIdx, setSelectedIdx] = useState(0);
    const [terminalOutput, setTerminalOutput] = useState<string[] | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const navigateTo = (href: string) => {
        setIsOpen(false);
        setQuery('');
        setTerminalOutput(null);
        if (href.endsWith('.pdf')) {
            window.open(href, '_blank');
            return;
        }
        router.push(href);
    };

    const applyThemePreset = (primary: string, accent: string, name: string) => {
        document.documentElement.classList.add('dark');
        localStorage.theme = 'dark';
        document.documentElement.style.setProperty('--primary', primary);
        document.documentElement.style.setProperty('--accent', accent);
        localStorage.setItem('primaryColor', primary);
        localStorage.setItem('accentColor', accent);
        window.dispatchEvent(new Event('theme-change'));
        setTerminalOutput([
            `[OK] DARK_KERNEL :: ENABLED`,
            `[OK] ${name} (${primary}) :: INJECTED`,
            `> VISUAL_OVERRIDE COMPLETE.`,
        ]);
    };

    const commands: CommandItem[] = [
        { cmd: 'goto #home', label: 'HOME // BASE', description: 'Jump to hero & live network graph', icon: Terminal, action: () => navigateTo('/#home') },
        { cmd: 'goto #about', label: 'ABOUT // DOSSIER', description: 'Read operator profile', icon: Shield, action: () => navigateTo('/#about') },
        { cmd: 'goto #skills', label: 'SKILLS // ARSENAL', description: 'Inspect technical stack', icon: Cpu, action: () => navigateTo('/#skills') },
        { cmd: 'open /projects', label: 'PROJECTS // DEPLOYMENTS', description: 'Browse shipped web applications', icon: FolderGit2, action: () => navigateTo('/projects') },
        { cmd: 'open /certificates', label: 'CERTS // CREDENTIALS', description: 'View verified certifications', icon: Award, action: () => navigateTo('/certificates') },
        { cmd: 'open /cv.pdf', label: 'RESUME // EXTRACT_CV', description: 'Open downloadable PDF resume', icon: FileText, action: () => navigateTo('/cv.pdf') },
        { cmd: 'goto #contact', label: 'CONTACT // UPLINK', description: 'Send encrypted message', icon: Mail, action: () => navigateTo('/#contact') },
        { cmd: 'theme matrix', label: 'THEME // MATRIX_MODE', description: 'Inject #00FF41 hacker green preset', icon: Sparkles, action: () => applyThemePreset('#00ff41', '#16a34a', 'MATRIX_GREEN') },
        { cmd: 'theme cyber', label: 'THEME // CYBER_CYAN', description: 'Inject #06B6D4 neon cyan preset', icon: Sparkles, action: () => applyThemePreset('#06b6d4', '#0891b2', 'CYBER_CYAN') },
        {
            cmd: 'scan',
            label: 'SCAN // PORT_PROBE',
            description: 'Run simulated reconnaissance sweep',
            icon: Radio,
            action: () =>
                setTerminalOutput([
                    '[+] PROBING LOCAL_NODE 192.168.10.42 ...',
                    '    PORT 443/HTTPS  [OPEN]  TLSv1.3 // AES-256-GCM',
                    '    PORT 3000/NEXT  [OPEN]  REACT_HYDRATION_ACTIVE',
                    '    PORT 9050/TOR   [FILTERED] WAF_GATEWAY',
                    '[OK] 0 CRITICAL VULNERABILITIES DETECTED.',
                ]),
        },
        {
            cmd: 'whoami',
            label: 'WHOAMI // OPERATOR',
            description: 'Print Muhammad Essa operator summary',
            icon: Terminal,
            action: () =>
                setTerminalOutput([
                    'OPERATOR   : MUHAMMAD ESSA',
                    'ROLE       : FRONTEND_ARCHITECT // REACT & NEXT.JS',
                    'UNIT       : NORTH AIMS TECHNOLOGY',
                    'CLEARANCE  : PUBLIC_ACCESS (LVL_1)',
                ]),
        },
        {
            cmd: 'hint',
            label: 'HINT // HIDDEN_VAULT',
            description: 'Decrypt clue for secret root vault',
            icon: Shield,
            action: () =>
                setTerminalOutput([
                    '[CLASSIFIED_CLUE]',
                    '> LOCATE THE CYBER MASK IN THE HERO SECTOR.',
                    '> TRIPLE-TAP THE LEFT OPTIC TO TRIGGER ROOT_VAULT.',
                    '> WARNING: WRONG CLICKS ENGAGE COUNTERMEASURE.',
                ]),
        },
    ];

    const filtered = commands.filter(
        (c) =>
            c.cmd.toLowerCase().includes(query.toLowerCase()) ||
            c.label.toLowerCase().includes(query.toLowerCase()) ||
            c.description.toLowerCase().includes(query.toLowerCase())
    );

    useEffect(() => {
        setSelectedIdx(0);
    }, [query]);

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'm') {
                e.preventDefault();
                setIsOpen((prev) => !prev);
            } else if (e.key === 'Escape') {
                setIsOpen(false);
            }
        };

        const onOpenEvent = () => setIsOpen(true);

        window.addEventListener('keydown', onKeyDown);
        window.addEventListener('open-cmd-palette', onOpenEvent);
        return () => {
            window.removeEventListener('keydown', onKeyDown);
            window.removeEventListener('open-cmd-palette', onOpenEvent);
        };
    }, []);

    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 50);
        } else {
            setQuery('');
            setTerminalOutput(null);
            setSelectedIdx(0);
        }
    }, [isOpen]);

    const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'ArrowDown' && filtered.length > 0) {
            e.preventDefault();
            setSelectedIdx((prev) => (prev + 1) % filtered.length);
        } else if (e.key === 'ArrowUp' && filtered.length > 0) {
            e.preventDefault();
            setSelectedIdx((prev) => (prev - 1 + filtered.length) % filtered.length);
        }
    };

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const raw = query.trim().toLowerCase();
        if (raw === 'clear') {
            setQuery('');
            setTerminalOutput(null);
            return;
        }
        if (raw === 'ping') {
            setTerminalOutput([
                'PING CORE_ORIGIN (127.0.0.1): 56 data bytes',
                '64 bytes: icmp_seq=0 ttl=64 time=0.41 ms',
                '64 bytes: icmp_seq=1 ttl=64 time=0.38 ms',
                '> UPLINK LATENCY: OPTIMAL',
            ]);
            return;
        }
        if (filtered.length > 0) {
            const target = filtered[selectedIdx] ?? filtered[0];
            target.action();
        } else if (raw) {
            setTerminalOutput([
                `[ERR] UNKNOWN COMMAND: "${query.trim()}"`,
                '> TRY "scan", "ping", "whoami", "hint", "theme matrix", OR "clear".',
            ]);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsOpen(false)}
                    className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4 font-mono"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.94, y: -14 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.94, y: -14 }}
                        transition={{ duration: 0.18 }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-xl bg-[#030905] border border-[#00ff41]/45 rounded-xl shadow-[0_0_50px_rgba(0,255,65,0.22)] overflow-hidden relative"
                    >
                        {/* Subtle CRT Scanline Overlay */}
                        <div
                            className="pointer-events-none absolute inset-0 opacity-[0.06]"
                            style={{
                                backgroundImage: 'repeating-linear-gradient(0deg, #00ff41 0px, #00ff41 1px, transparent 1px, transparent 3px)',
                            }}
                        />

                        {/* Corner HUD Ticks */}
                        <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-[#00ff41] pointer-events-none" />
                        <span className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#00ff41] pointer-events-none" />

                        {/* Top Bar */}
                        <div className="relative flex items-center justify-between px-4 py-2.5 border-b border-[#00ff41]/25 bg-[#00ff41]/10">
                            <span className="text-[11px] font-bold tracking-widest text-[#00ff41] flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-[#00ff41] animate-pulse" />
                                PHANTOM_SHELL // PID:0x8F2
                            </span>
                            <div className="flex items-center gap-3">
                                <span className="hidden sm:inline text-[10px] text-cyan-400/80">CTRL+M</span>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="text-[#00ff41]/60 hover:text-[#00ff41] transition-colors"
                                    aria-label="Close command palette"
                                >
                                    <X size={15} />
                                </button>
                            </div>
                        </div>

                        {/* Command Input */}
                        <form onSubmit={handleFormSubmit} className="relative flex items-center gap-2 px-4 py-3 border-b border-[#00ff41]/20">
                            <span className="text-[#00ff41] font-bold text-xs sm:text-sm whitespace-nowrap">root@essa:~$</span>
                            <input
                                ref={inputRef}
                                type="text"
                                value={query}
                                onKeyDown={handleInputKeyDown}
                                onChange={(e) => {
                                    setQuery(e.target.value);
                                    setTerminalOutput(null);
                                }}
                                placeholder="scan, ping, whoami, hint, theme matrix..."
                                className="w-full bg-transparent text-[#00ff41] placeholder-[#00ff41]/35 text-xs sm:text-sm focus:outline-none"
                            />
                            <span className="text-[10px] px-1.5 py-0.5 rounded border border-[#00ff41]/25 text-[#00ff41]/60">ESC</span>
                        </form>

                        {/* Output Banner */}
                        {terminalOutput && (
                            <div className="relative px-4 py-3 bg-[#00ff41]/10 border-b border-[#00ff41]/25 text-[11px] sm:text-xs text-[#00ff41] space-y-1">
                                {terminalOutput.map((line, i) => (
                                    <div key={i}>{line}</div>
                                ))}
                            </div>
                        )}

                        {/* Command List */}
                        <div className="relative max-h-72 overflow-y-auto p-2 space-y-1">
                            {filtered.map((item, idx) => {
                                const isSelected = idx === selectedIdx;
                                return (
                                    <button
                                        key={item.cmd}
                                        onMouseEnter={() => setSelectedIdx(idx)}
                                        onClick={item.action}
                                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left border transition-all group ${
                                            isSelected
                                                ? 'bg-[#00ff41]/15 border-[#00ff41]/40 shadow-[0_0_15px_rgba(0,255,65,0.12)]'
                                                : 'border-transparent hover:bg-[#00ff41]/10 hover:border-[#00ff41]/25'
                                        }`}
                                    >
                                        <div className="flex items-center gap-3 min-w-0">
                                            <item.icon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#00ff41]' : 'text-[#00ff41]/65'}`} />
                                            <div className="min-w-0">
                                                <div className="text-xs font-bold text-[#00ff41] tracking-wider truncate">{item.label}</div>
                                                <div className="text-[10px] text-[#00ff41]/55 truncate">{item.description}</div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2 shrink-0 ml-2">
                                            <span className="hidden sm:inline text-[10px] text-cyan-400/85 bg-cyan-400/10 px-2 py-0.5 rounded">
                                                {item.cmd}
                                            </span>
                                            <ArrowRight
                                                size={13}
                                                className={`transition-all ${
                                                    isSelected ? 'text-[#00ff41] translate-x-0.5' : 'text-[#00ff41]/40'
                                                }`}
                                            />
                                        </div>
                                    </button>
                                );
                            })}
                            {filtered.length === 0 && (
                                <div className="px-3 py-6 text-center text-xs text-[#00ff41]/55">
                                    NO MATCHING MODULE. PRESS ENTER FOR &quot;ping&quot; OR TRY &quot;hint&quot;.
                                </div>
                            )}
                        </div>

                        {/* Footer Hint */}
                        <div className="relative flex items-center justify-between px-4 py-1.5 border-t border-[#00ff41]/15 bg-black/50 text-[10px] text-[#00ff41]/50">
                            <span>↑↓ NAVIGATE // ENTER EXECUTE</span>
                            <span>TRY: scan · ping · clear</span>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
