'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

const HACKER_ALERTS = [
    '> INTRUSION_DETECTED // TRACE_ACTIVE',
    '> UNAUTHORIZED_NODE // ACCESS_DENIED',
    '> FIREWALL_BREACH_ATTEMPT // LOGGED',
    '> INVALID_CIPHER // COUNTERMEASURE_ON',
];

export default function HackerMaskTrigger() {
    const router = useRouter();
    const [clicks, setClicks] = useState(0);
    const [unlocking, setUnlocking] = useState(false);
    const [threatActive, setThreatActive] = useState(false);
    const [alertText, setAlertText] = useState('');
    const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const threatTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        return () => {
            if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
            if (threatTimerRef.current) clearTimeout(threatTimerRef.current);
        };
    }, []);

    const triggerHackerAction = (customMsg?: string) => {
        if (unlocking) return;
        if (threatTimerRef.current) clearTimeout(threatTimerRef.current);

        const msg =
            customMsg ||
            HACKER_ALERTS[Math.floor(Math.random() * HACKER_ALERTS.length)];
        setAlertText(msg);
        setThreatActive(true);
        setClicks(0);

        threatTimerRef.current = setTimeout(() => {
            setThreatActive(false);
        }, 1500);
    };

    const handleWrongClick = () => {
        if (unlocking) return;
        if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
        triggerHackerAction();
    };

    const handleLeftEyeClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (unlocking) return;

        if (threatActive) {
            setThreatActive(false);
            if (threatTimerRef.current) clearTimeout(threatTimerRef.current);
        }

        if (resetTimerRef.current) clearTimeout(resetTimerRef.current);

        const nextClicks = clicks + 1;
        setClicks(nextClicks);

        if (nextClicks >= 3) {
            setUnlocking(true);
            setTimeout(() => {
                router.push('/vault/login');
            }, 380);
        } else {
            // Less clicks before timeout -> open mouth & trigger hacker countermeasure
            resetTimerRef.current = setTimeout(() => {
                triggerHackerAction('> INCOMPLETE_KEY // TRACE_INITIATED');
            }, 2000);
        }
    };

    const activeAccent = unlocking
        ? '#22c55e'
        : threatActive
            ? '#ef4444'
            : 'var(--primary)';

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative flex flex-col items-center justify-center shrink-0 select-none group"
        >
            {/* Intense Cyber Threat Aura */}
            <div
                className="absolute inset-0 rounded-full blur-2xl pointer-events-none transition-all duration-300"
                style={{
                    background: `radial-gradient(circle, ${activeAccent} 0%, rgba(0,0,0,0) 70%)`,
                    opacity: unlocking || threatActive ? 0.7 : clicks > 0 ? 0.45 : 0.24,
                }}
            />

            <motion.div
                animate={
                    threatActive
                        ? { x: [-4, 4, -3, 3, -2, 2, 0], y: [0, -2, 2, 0] }
                        : { y: [0, -6, 0] }
                }
                transition={
                    threatActive
                        ? { duration: 0.35, repeat: 1 }
                        : { duration: 3.6, repeat: Infinity, ease: 'easeInOut' }
                }
                onClick={handleWrongClick}
                className="relative w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 lg:w-44 lg:h-44 flex items-center justify-center cursor-pointer"
            >
                {/* Outer Counter-Rotating Targeting HUD Ring */}
                <motion.svg
                    viewBox="0 0 140 140"
                    className="absolute inset-0 w-full h-full pointer-events-none opacity-55"
                    animate={{ rotate: 360 }}
                    transition={{ duration: threatActive ? 4 : 24, repeat: Infinity, ease: 'linear' }}
                >
                    <circle
                        cx="70"
                        cy="70"
                        r="66"
                        fill="none"
                        stroke={activeAccent}
                        strokeWidth="1"
                        strokeDasharray="10 6 2 6"
                    />
                    <line x1="70" y1="2" x2="70" y2="10" stroke={activeAccent} strokeWidth="1.5" />
                    <line x1="70" y1="130" x2="70" y2="138" stroke={activeAccent} strokeWidth="1.5" />
                    <line x1="2" y1="70" x2="10" y2="70" stroke={activeAccent} strokeWidth="1.5" />
                    <line x1="130" y1="70" x2="138" y2="70" stroke={activeAccent} strokeWidth="1.5" />
                </motion.svg>

                {/* Inner Reverse-Rotating Cyber Lock Ring */}
                <motion.svg
                    viewBox="0 0 140 140"
                    className="absolute inset-0 w-full h-full pointer-events-none opacity-40"
                    animate={{ rotate: -360 }}
                    transition={{ duration: threatActive ? 3 : 16, repeat: Infinity, ease: 'linear' }}
                >
                    <circle
                        cx="70"
                        cy="70"
                        r="57"
                        fill="none"
                        stroke={activeAccent}
                        strokeWidth="0.9"
                        strokeDasharray="24 14 4 14"
                    />
                </motion.svg>

                {/* Menacing Cyber Hacker Mask SVG */}
                <svg
                    viewBox="0 0 140 140"
                    className={`w-[86%] h-[86%] drop-shadow-[0_0_18px_rgba(0,0,0,0.95)] transition-transform duration-300 group-hover:scale-105 ${unlocking ? 'scale-110' : ''}`}
                >
                    <defs>
                        <linearGradient id="darkHood" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#1e293b" />
                            <stop offset="55%" stopColor="#090d16" />
                            <stop offset="100%" stopColor="#02040a" />
                        </linearGradient>
                        <linearGradient id="cyberMask" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#161f30" />
                            <stop offset="60%" stopColor="#0b101b" />
                            <stop offset="100%" stopColor="#03050a" />
                        </linearGradient>
                        <linearGradient id="visorScan" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="transparent" />
                            <stop offset="50%" stopColor={activeAccent} stopOpacity="0.32" />
                            <stop offset="100%" stopColor="transparent" />
                        </linearGradient>
                        <filter id="neonGlow" x="-60%" y="-60%" width="220%" height="220%">
                            <feGaussianBlur stdDeviation="2.8" result="blur" />
                            <feMerge>
                                <feMergeNode in="blur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                        <clipPath id="maskClip">
                            <path d="M70 28 L46 36 L39 58 L43 84 L58 104 L70 110 L82 104 L97 84 L101 58 L94 36 Z" />
                        </clipPath>
                    </defs>

                    {/* Jagged / Sharp Menacing Hood */}
                    <path
                        d="M70 12 L42 22 L24 48 L20 82 L32 112 L50 105 L70 122 L90 105 L108 112 L120 82 L116 48 L98 22 Z"
                        fill="url(#darkHood)"
                        stroke={activeAccent}
                        strokeWidth="1.8"
                        strokeLinejoin="round"
                    />

                    {/* Inner Deep Void Shadow */}
                    <path
                        d="M70 19 L46 29 L31 52 L28 80 L40 102 L70 114 L100 102 L112 80 L109 52 L94 29 Z"
                        fill="#020307"
                    />

                    {/* Hood Armor / Shoulder Stitch Lines */}
                    <path d="M31 52 L42 56 M109 52 L98 56 M28 80 L41 82 M112 80 L99 82" stroke={activeAccent} strokeWidth="1" opacity="0.45" />

                    {/* Angular Cyber-Skull Mask Shell */}
                    <path
                        d="M70 28 L46 36 L39 58 L43 84 L58 104 L70 110 L82 104 L97 84 L101 58 L94 36 Z"
                        fill="url(#cyberMask)"
                        stroke={activeAccent}
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                    />

                    {/* Animated Laser Scan Beam inside Mask */}
                    <g clipPath="url(#maskClip)">
                        <motion.rect
                            x="35"
                            width="70"
                            height="14"
                            fill="url(#visorScan)"
                            animate={{ y: [24, 102, 24] }}
                            transition={{ duration: threatActive ? 0.9 : 3.2, repeat: Infinity, ease: 'easeInOut' }}
                        />
                    </g>

                    {/* Forehead Cyber Crest / Threat Emblem */}
                    <path d="M70 32 L64 42 L70 46 L76 42 Z" fill={activeAccent} opacity="0.75" />
                    <path d="M52 38 L61 45 M88 38 L79 45" stroke={activeAccent} strokeWidth="1.2" opacity="0.55" />

                    {/* Sharp Angry Brow Ridges */}
                    <path d="M42 52 L56 57 L66 59" fill="none" stroke={activeAccent} strokeWidth="2" strokeLinecap="round" />
                    <path d="M98 52 L84 57 L74 59" fill="none" stroke={activeAccent} strokeWidth="2" strokeLinecap="round" />

                    {/* Cheek Armor Plates & Circuit Scars */}
                    <path d="M41 68 L49 74 L48 86 M99 68 L91 74 L92 86" fill="none" stroke={activeAccent} strokeWidth="1.1" opacity="0.5" />

                    {/* Inner Open Mouth Cavity (Visible when jaw drops open on wrong/less click) */}
                    <motion.g
                        initial={false}
                        animate={{ opacity: threatActive ? 1 : 0, scaleY: threatActive ? 1 : 0.2 }}
                        transition={{ duration: 0.18 }}
                        style={{ transformOrigin: '70px 84px' }}
                    >
                        <path
                            d="M54 81 L86 81 L82 99 L70 105 L58 99 Z"
                            fill="#1a0305"
                            stroke="#ef4444"
                            strokeWidth="1.2"
                        />
                        {/* Glowing Cyber Fangs / Teeth */}
                        <path d="M57 81 L60 88 L63 81 M66 81 L70 90 L74 81 M77 81 L80 88 L83 81" fill="#ef4444" filter="url(#neonGlow)" />
                        <path d="M60 99 L63 93 L66 99 M74 99 L77 93 L80 99" fill="#ef4444" opacity="0.85" />
                    </motion.g>

                    {/* Cyber Respirator / Jaw Grille (Drops open when threatActive) */}
                    <motion.g
                        initial={false}
                        animate={{ y: threatActive ? 12 : 0 }}
                        transition={{ type: 'spring', stiffness: 360, damping: 18 }}
                    >
                        <path
                            d="M54 84 L62 80 L78 80 L86 84 L81 98 L70 104 L59 98 Z"
                            fill="#060911"
                            stroke={activeAccent}
                            strokeWidth="1.2"
                            opacity="0.95"
                        />
                        <line x1="62" y1="86" x2="62" y2="96" stroke={activeAccent} strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
                        <line x1="67" y1="85" x2="67" y2="98" stroke={activeAccent} strokeWidth="1.6" strokeLinecap="round" opacity="0.9" />
                        <line x1="73" y1="85" x2="73" y2="98" stroke={activeAccent} strokeWidth="1.6" strokeLinecap="round" opacity="0.9" />
                        <line x1="78" y1="86" x2="78" y2="96" stroke={activeAccent} strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
                    </motion.g>

                    {/* Right Eye (Viewer's Right - Menacing Slit + Cyber Iris) */}
                    <g filter="url(#neonGlow)">
                        <path d="M77 62 L94 56 L90 64 L78 65 Z" fill={activeAccent} opacity="0.92" />
                        <circle cx="85" cy="61" r="1.5" fill="#ffffff" opacity="0.9" />
                    </g>

                    {/* Left Eye (Viewer's Left - Secret 3-Click Trigger to /vault/login) */}
                    <g
                        onClick={handleLeftEyeClick}
                        className="cursor-pointer"
                        role="button"
                        aria-label="Hacker Mask Eye"
                    >
                        <circle cx="55" cy="61" r="14" fill="transparent" />

                        <g
                            filter="url(#neonGlow)"
                            style={{
                                transformOrigin: '55px 61px',
                                transform: clicks > 0 || threatActive ? `scale(${1 + clicks * 0.1 + (threatActive ? 0.15 : 0)})` : 'scale(1)',
                                transition: 'transform 150ms ease',
                            }}
                        >
                            <path d="M63 62 L46 56 L50 64 L62 65 Z" fill={activeAccent} opacity={unlocking ? 1 : 0.92} />
                            <circle cx="55" cy="61" r="1.6" fill="#ffffff" opacity="0.95" />
                        </g>

                        {clicks > 0 && (
                            <circle
                                cx="55"
                                cy="61"
                                r={8 + clicks * 2.5}
                                fill="none"
                                stroke={activeAccent}
                                strokeWidth="1.2"
                                strokeDasharray="3 2"
                                opacity={0.85}
                            />
                        )}
                    </g>
                </svg>
            </motion.div>

            {/* Hacker Countermeasure Terminal Alert on Wrong / Incomplete Click */}
            <AnimatePresence>
                {threatActive && (
                    <motion.div
                        initial={{ opacity: 0, y: -6, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -4, scale: 0.9 }}
                        className="absolute -bottom-7 whitespace-nowrap px-2.5 py-1 rounded bg-red-950/90 border border-red-500/70 text-red-400 font-mono text-[9px] sm:text-[10px] tracking-wider shadow-[0_0_15px_rgba(239,68,68,0.45)] pointer-events-none z-20"
                    >
                        {alertText}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
