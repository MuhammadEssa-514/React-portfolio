'use client';

import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

export default function HeroTopologyGraph() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="w-full max-w-7xl mt-8 md:mt-10 z-10"
        >
            <div className="border border-primary/25 dark:border-[#00ff41]/25 bg-white/75 dark:bg-black/75 backdrop-blur-md rounded-xl p-3 sm:p-4 shadow-lg dark:shadow-[0_0_25px_rgba(0,255,65,0.08)] relative overflow-hidden">
                {/* Subtle Neon Corner Ticks */}
                <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-primary dark:border-[#00ff41] pointer-events-none" />
                <span className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-primary dark:border-[#00ff41] pointer-events-none" />

                {/* Header Strip */}
                <div className="flex items-center justify-between border-b border-gray-200 dark:border-[#00ff41]/20 pb-2 mb-2.5 font-mono">
                    <span className="text-[10px] sm:text-xs font-black tracking-widest uppercase flex items-center gap-1.5 text-gray-800 dark:text-[#00ff41]">
                        <Zap size={13} className="text-primary dark:text-cyan-400 animate-pulse" />
                        SYSTEM_TOPOLOGY // LIVE_NETWORK_GRAPH
                    </span>
                    <span className="text-[9px] sm:text-[10px] text-primary dark:text-cyan-400 font-bold tracking-wider flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary dark:bg-[#00ff41] animate-ping" />
                        MONITORING_BUS
                    </span>
                </div>

                {/* Animated Cyber Topology SVG */}
                <div className="relative h-28 sm:h-32 md:h-36 bg-gray-950/95 dark:bg-[#030906] border border-gray-800 dark:border-[#00ff41]/20 rounded-lg overflow-hidden">
                    <svg viewBox="0 0 800 140" preserveAspectRatio="none" className="w-full h-full">
                        {/* Cyber Grid */}
                        <path
                            d="M0 35 H800 M0 70 H800 M0 105 H800 M100 0 V140 M200 0 V140 M300 0 V140 M400 0 V140 M500 0 V140 M600 0 V140 M700 0 V140"
                            stroke="#00ff41"
                            strokeOpacity="0.08"
                        />

                        {/* Animated Packet Arcs */}
                        <motion.path
                            d="M 95 70 Q 260 12 440 42"
                            fill="none"
                            stroke="#00ff41"
                            strokeWidth="2"
                            strokeDasharray="7 5"
                            animate={{ strokeDashoffset: [0, -48] }}
                            transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
                        />
                        <motion.path
                            d="M 95 70 Q 380 126 690 62"
                            fill="none"
                            stroke="#06b6d4"
                            strokeWidth="2"
                            strokeDasharray="7 5"
                            animate={{ strokeDashoffset: [0, -48] }}
                            transition={{ duration: 2.1, repeat: Infinity, ease: 'linear' }}
                        />
                        <motion.path
                            d="M 95 70 Q 230 96 365 108"
                            fill="none"
                            stroke="#00ff41"
                            strokeWidth="1.5"
                            strokeDasharray="5 4"
                            animate={{ strokeDashoffset: [0, -36] }}
                            transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
                        />
                        <motion.path
                            d="M 440 42 Q 565 25 690 62"
                            fill="none"
                            stroke="#f59e0b"
                            strokeWidth="1.5"
                            strokeDasharray="5 4"
                            animate={{ strokeDashoffset: [0, -36] }}
                            transition={{ duration: 1.9, repeat: Infinity, ease: 'linear' }}
                        />

                        {/* Origin Node */}
                        <circle cx="95" cy="70" r="7" fill="#00ff41" />
                        <circle cx="95" cy="70" r="14" fill="none" stroke="#00ff41" opacity="0.55" />
                        <text x="42" y="100" fill="#00ff41" fontSize="10" fontWeight="bold" fontFamily="monospace">
                            CORE_ORIGIN
                        </text>

                        {/* Gateway Node */}
                        <circle cx="440" cy="42" r="6" fill="#06b6d4" />
                        <circle cx="440" cy="42" r="12" fill="none" stroke="#06b6d4" opacity="0.4" />
                        <text x="398" y="25" fill="#06b6d4" fontSize="10" fontWeight="bold" fontFamily="monospace">
                            WAF_GATEWAY
                        </text>

                        {/* Lower Vault / UI Node */}
                        <circle cx="365" cy="108" r="5.5" fill="#00ff41" />
                        <text x="320" y="128" fill="#00ff41" fontSize="10" fontWeight="bold" fontFamily="monospace">
                            SYS_NODE_05
                        </text>

                        {/* Edge Target Node */}
                        <circle cx="690" cy="62" r="7" fill="#f59e0b" />
                        <circle cx="690" cy="62" r="13" fill="none" stroke="#f59e0b" opacity="0.45" />
                        <text x="635" y="90" fill="#f59e0b" fontSize="10" fontWeight="bold" fontFamily="monospace">
                            192.168.10.42
                        </text>
                    </svg>
                </div>
            </div>
        </motion.div>
    );
}
