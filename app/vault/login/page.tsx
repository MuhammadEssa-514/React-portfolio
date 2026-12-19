'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
    Terminal,
    ShieldAlert,
    Loader2,
    Eye,
    EyeOff,
    ArrowLeft,
    Cpu,
    Wifi,
    Activity
} from 'lucide-react';

const BOOT_LOGS = [
    '[OK] KERNEL_SECURITY_MODULE v5.4.0 // LOADED',
    '[OK] E2EE_TUNNEL: AES-256-GCM :: PORT_443_ACTIVE',
    '[OK] BIOMETRIC_EYE_BYPASS: LEVEL_5_VERIFIED',
    '[!] AWAITING_ROOT_DECRYPTION_PASSPHRASE...',
];

const HEX_COLUMNS = [
    '0x7F 9A 01 FF 4C 8B',
    'A3 00 E9 7B 12 C4 55',
    'FF 3D 88 01 6E 90 AA',
    '19 B2 44 7C 0F E1 33',
    'C8 51 0A D4 99 2E 71',
    '4B 82 F0 11 63 A7 09',
];

export default function VaultLogin() {
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [granted, setGranted] = useState(false);
    const [visibleLogs, setVisibleLogs] = useState<number>(0);
    const router = useRouter();

    useEffect(() => {
        const timers = BOOT_LOGS.map((_, idx) =>
            setTimeout(() => setVisibleLogs(idx + 1), (idx + 1) * 140)
        );
        return () => timers.forEach(clearTimeout);
    }, []);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/vault/auth', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password }),
            });

            const data = await res.json();

            if (data.success) {
                setGranted(true);
                setTimeout(() => {
                    router.push('/vault');
                }, 450);
            } else {
                setError('[ERR_401] INVALID_MASTER_KEY // INTRUSION_LOGGED');
            }
        } catch {
            setError('[ERR_503] UPLINK_TIMEOUT // RETRY_HANDSHAKE');
        } finally {
            setLoading(false);
        }
    };

    const accentHex = granted ? '#22c55e' : error ? '#ef4444' : '#10b981';

    const accentBorder = granted
        ? 'border-emerald-400/90 shadow-[0_0_45px_rgba(34,197,94,0.4)]'
        : error
            ? 'border-red-500/90 shadow-[0_0_45px_rgba(239,68,68,0.35)]'
            : 'border-emerald-500/45 shadow-[0_0_35px_rgba(16,185,129,0.22)]';

    return (
        <main className="h-[100dvh] bg-[#010302] flex flex-col items-center justify-center px-3 sm:px-6 pt-16 pb-24 md:pt-24 md:pb-24 lg:pb-6 relative overflow-hidden font-mono">
            {/* Cyber Grid Background */}
            <div
                className="absolute inset-0 pointer-events-none opacity-20"
                style={{
                    backgroundImage:
                        'linear-gradient(to right, rgba(16, 185, 129, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(16, 185, 129, 0.14) 1px, transparent 1px)',
                    backgroundSize: '32px 32px',
                }}
            />

            {/* Subtle Falling Hex Stream */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.07] flex justify-around text-[10px] text-emerald-400 select-none">
                {HEX_COLUMNS.map((col, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ y: '-20%' }}
                        animate={{ y: '110%' }}
                        transition={{
                            duration: 7 + idx * 1.4,
                            repeat: Infinity,
                            ease: 'linear',
                            delay: idx * 0.6,
                        }}
                        className="flex flex-col gap-3 tracking-widest"
                    >
                        {col.split(' ').map((byte, bIdx) => (
                            <span key={bIdx}>{byte}</span>
                        ))}
                    </motion.div>
                ))}
            </div>

            {/* CRT Scanlines */}
            <div
                className="absolute inset-0 pointer-events-none opacity-30"
                style={{
                    backgroundImage:
                        'repeating-linear-gradient(0deg, rgba(0,0,0,0.45) 0px, rgba(0,0,0,0.45) 1px, transparent 1px, transparent 3px)',
                }}
            />

            {/* Ambient Glow */}
            <div
                className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-[130px] pointer-events-none transition-colors duration-500"
                style={{
                    background: error ? 'rgba(239, 68, 68, 0.18)' : 'rgba(16, 185, 129, 0.16)',
                }}
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={
                    error
                        ? { opacity: 1, scale: 1, y: 0, x: [-5, 5, -4, 4, 0] }
                        : { opacity: 1, scale: 1, y: 0, x: 0 }
                }
                transition={{ duration: 0.35 }}
                className={`w-full max-w-md sm:max-w-lg rounded-xl bg-[#050a08]/95 backdrop-blur-xl border ${accentBorder} relative overflow-hidden transition-colors duration-300`}
            >
                {/* Neon Cyber Corner Brackets */}
                <span className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 pointer-events-none z-20" style={{ borderColor: accentHex }} />
                <span className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 pointer-events-none z-20" style={{ borderColor: accentHex }} />
                <span className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 pointer-events-none z-20" style={{ borderColor: accentHex }} />
                <span className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 pointer-events-none z-20" style={{ borderColor: accentHex }} />

                {/* Top Terminal Window Bar */}
                <div className="flex items-center justify-between px-3.5 sm:px-4 py-2 bg-[#08120e] border-b border-emerald-500/20 text-[10px] sm:text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                        <div className="flex items-center gap-1.5 shrink-0">
                            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                        </div>
                        <span className="text-emerald-400/90 truncate ml-1">
                            root@vault-0x05:~/auth_gateway.sh
                        </span>
                    </div>
                    <span
                        className={`px-2 py-0.5 rounded text-[9px] font-bold tracking-wider border shrink-0 ${
                            granted
                                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
                                : error
                                    ? 'bg-red-500/20 text-red-400 border-red-500/50 animate-pulse'
                                    : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                        }`}
                    >
                        {granted ? 'GRANTED' : error ? 'BREACH_ALERT' : 'LOCKED'}
                    </span>
                </div>

                {/* Live Telemetry Strip */}
                <div className="flex items-center justify-between px-3.5 sm:px-4 py-1 bg-black/70 border-b border-emerald-500/10 text-[9px] sm:text-[10px] text-emerald-500/70">
                    <span className="flex items-center gap-1">
                        <Activity size={10} className="animate-pulse" />
                        CIPHER: AES-256-GCM
                    </span>
                    <span className="hidden sm:inline">PORT: 443/SSH</span>
                    <span className={error ? 'text-red-400 font-bold' : 'text-emerald-400'}>
                        {error ? 'THREAT: HIGH' : granted ? 'CLEARANCE: LVL_5' : 'STATUS: ARMED'}
                    </span>
                </div>

                {/* Terminal Body */}
                <div className="p-4 sm:p-5 space-y-3.5">
                    {/* Boot Handshake Stream */}
                    <div className="bg-black/75 border border-emerald-500/15 rounded-lg p-2.5 text-[10px] sm:text-[11px] space-y-0.5 leading-snug">
                        {BOOT_LOGS.slice(0, visibleLogs).map((line, i) => (
                            <div
                                key={i}
                                className={
                                    line.startsWith('[!]')
                                        ? 'text-amber-400'
                                        : 'text-emerald-400/85'
                                }
                            >
                                {line}
                            </div>
                        ))}
                    </div>

                    {/* Hacker Logo + Header */}
                    <div className="flex items-center gap-3.5">
                        {/* Menacing Hooded Hacker Logo (Replaces Lock) */}
                        <div className="relative w-14 h-14 sm:w-16 sm:h-16 shrink-0 flex items-center justify-center rounded-lg bg-black/80 border border-emerald-500/30 overflow-hidden">
                            <motion.svg
                                viewBox="0 0 100 100"
                                className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
                                animate={{ rotate: 360 }}
                                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                            >
                                <circle
                                    cx="50"
                                    cy="50"
                                    r="45"
                                    fill="none"
                                    stroke={accentHex}
                                    strokeWidth="1"
                                    strokeDasharray="6 6"
                                />
                            </motion.svg>

                            <svg viewBox="0 0 100 100" className="w-12 h-12 sm:w-14 sm:h-14 relative z-10">
                                {/* Jagged Hood */}
                                <path
                                    d="M50 8 L28 18 L15 40 L13 68 L23 90 L37 84 L50 95 L63 84 L77 90 L87 68 L85 40 L72 18 Z"
                                    fill="#0a120f"
                                    stroke={accentHex}
                                    strokeWidth="2"
                                    strokeLinejoin="round"
                                />
                                {/* Inner Hood Shadow */}
                                <path
                                    d="M50 15 L32 24 L22 44 L21 66 L31 84 L50 91 L69 84 L79 66 L78 44 L68 24 Z"
                                    fill="#020504"
                                />
                                {/* Cyber Skull Mask */}
                                <path
                                    d="M50 22 L33 29 L28 46 L31 66 L42 80 L50 84 L58 80 L69 66 L72 46 L67 29 Z"
                                    fill="#0d1713"
                                    stroke={accentHex}
                                    strokeWidth="1.6"
                                />
                                {/* Angry Brow */}
                                <path d="M31 40 L43 44 M69 40 L57 44" stroke={accentHex} strokeWidth="2" strokeLinecap="round" />
                                {/* Glowing Eyes */}
                                <path d="M33 45 L45 48 L43 52 L34 50 Z" fill={accentHex} />
                                <path d="M67 45 L55 48 L57 52 L66 50 Z" fill={accentHex} />
                                {/* Respirator / Open Threat Jaw on Error */}
                                <motion.g
                                    animate={{ y: error ? 5 : 0 }}
                                    transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                                >
                                    <path
                                        d="M39 63 L61 63 L58 75 L50 79 L42 75 Z"
                                        fill="#040806"
                                        stroke={accentHex}
                                        strokeWidth="1.3"
                                    />
                                    <line x1="45" y1="65" x2="45" y2="74" stroke={accentHex} strokeWidth="1.4" />
                                    <line x1="50" y1="64" x2="50" y2="76" stroke={accentHex} strokeWidth="1.4" />
                                    <line x1="55" y1="65" x2="55" y2="74" stroke={accentHex} strokeWidth="1.4" />
                                </motion.g>
                            </svg>
                        </div>

                        <div className="min-w-0">
                            <h1 className="text-base sm:text-lg font-black text-white tracking-widest uppercase">
                                ROOT_VAULT <span className="text-emerald-400">//</span> OVERRIDE
                            </h1>
                            <p className="text-[10px] sm:text-xs text-emerald-400/75 mt-0.5">
                                BIOMETRIC_BYPASS_OK :: ENTER_ROOT_KEY
                            </p>
                        </div>
                    </div>

                    {/* Auth Form */}
                    <form onSubmit={handleLogin} className="space-y-3">
                        <div>
                            <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-emerald-400/80 mb-1.5">
                                <span>// MASTER_PASSPHRASE</span>
                                <span className="text-gray-500">SHA-256 // SALT_0x9F</span>
                            </div>

                            <div className="relative flex items-center bg-black/85 border border-emerald-500/35 focus-within:border-emerald-400 focus-within:shadow-[0_0_18px_rgba(16,185,129,0.3)] rounded-lg transition-all">
                                <span className="pl-3 pr-1.5 text-emerald-400 text-xs sm:text-sm font-bold select-none flex items-center gap-1">
                                    $&gt;
                                </span>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    autoFocus
                                    className="w-full bg-transparent py-2.5 pr-10 text-xs sm:text-sm text-emerald-300 focus:outline-none placeholder:text-emerald-900 tracking-wider"
                                    placeholder="ENTER_ROOT_KEY..."
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-2.5 p-1 text-gray-500 hover:text-emerald-400 transition-colors cursor-pointer"
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                >
                                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>

                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex items-center gap-2 text-red-400 text-[10px] sm:text-xs mt-2 bg-red-950/60 border border-red-500/40 rounded px-2.5 py-1.5"
                                >
                                    <ShieldAlert size={14} className="shrink-0" />
                                    <span>{error}</span>
                                </motion.div>
                            )}

                            {granted && (
                                <motion.div
                                    initial={{ opacity: 0, y: -6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex items-center gap-2 text-emerald-400 text-[10px] sm:text-xs mt-2 bg-emerald-950/60 border border-emerald-500/40 rounded px-2.5 py-1.5"
                                >
                                    <Terminal size={14} className="shrink-0" />
                                    <span>[OK_200] ACCESS_GRANTED // MOUNTING_VAULT...</span>
                                </motion.div>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={loading || granted}
                            className="w-full py-2.5 rounded-lg font-bold text-xs sm:text-sm tracking-widest uppercase text-black bg-emerald-400 hover:bg-emerald-300 disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-[0_0_22px_rgba(16,185,129,0.4)] hover:shadow-[0_0_30px_rgba(16,185,129,0.65)] flex items-center justify-center gap-2 cursor-pointer relative overflow-hidden group"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="animate-spin" size={16} />
                                    <span>BRUTE_VERIFYING...</span>
                                </>
                            ) : granted ? (
                                <span>ACCESS_GRANTED</span>
                            ) : (
                                <>
                                    <Terminal size={16} />
                                    <span>EXECUTE_AUTH // UNLOCK_VAULT</span>
                                </>
                            )}
                        </button>
                    </form>

                    {/* Terminal Status Footer */}
                    <div className="pt-2.5 border-t border-emerald-500/15 flex items-center justify-between text-[10px] sm:text-xs text-gray-500">
                        <button
                            type="button"
                            onClick={() => router.push('/')}
                            className="flex items-center gap-1.5 text-gray-400 hover:text-emerald-400 transition-colors cursor-pointer"
                        >
                            <ArrowLeft size={13} />
                            <span>ABORT_SESSION</span>
                        </button>
                        <div className="flex items-center gap-3 text-emerald-500/65">
                            <span className="hidden sm:inline-flex items-center gap-1">
                                <Cpu size={12} /> NODE_0x05
                            </span>
                            <span className="inline-flex items-center gap-1">
                                <Wifi size={12} /> TLS_1.3
                            </span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </main>
    );
}
