'use client';

import { motion } from 'framer-motion';
import { Terminal, ShieldCheck } from 'lucide-react';

const STATS = [
    { hex: '0x01', number: '3+', label: 'Years Experience' },
    { hex: '0x02', number: '90%', label: 'Professional Growth' },
    { hex: '0x03', number: '20+', label: 'Projects Completed' },
    { hex: '0x04', number: '24/7', label: 'Uptime & Support' },
];

export default function About() {
    return (
        <section id="about" className="py-20 relative z-10 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center mb-14"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded border border-primary/30 bg-primary/10 font-mono text-[11px] font-bold tracking-widest text-primary uppercase">
                        <Terminal size={12} />
                        // MODULE_01 :: OPERATOR_DOSSIER
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 transition-colors duration-300">
                        About <span className="text-[var(--primary)] font-mono">Me</span>
                    </h2>
                    <div className="h-1 w-24 bg-[var(--primary)] mx-auto rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
                    {/* Terminal Dossier Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="relative rounded-xl border border-primary/25 dark:border-[#00ff41]/30 bg-white/80 dark:bg-black/80 backdrop-blur-md shadow-xl overflow-hidden"
                    >
                        <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-primary dark:border-[#00ff41] pointer-events-none" />
                        <span className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-primary dark:border-[#00ff41] pointer-events-none" />

                        <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-200 dark:border-[#00ff41]/20 bg-gray-50/80 dark:bg-[#041008] font-mono text-[11px]">
                            <span className="text-gray-700 dark:text-[#00ff41] font-bold tracking-wider flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-primary dark:bg-[#00ff41] animate-pulse" />
                                root@essa:~/profile.md
                            </span>
                            <span className="text-primary dark:text-cyan-400 font-bold flex items-center gap-1 text-[10px]">
                                <ShieldCheck size={12} /> VERIFIED
                            </span>
                        </div>

                        <div className="p-6 sm:p-7 space-y-5 text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-300 transition-colors duration-300">
                            <p>
                                I am a dedicated <span className="text-gray-900 dark:text-white font-semibold">Frontend Web Developer</span> with <span className="text-[var(--primary)] font-mono font-bold">3+ years</span> of hands-on experience in designing and developing responsive, scalable, and visually engaging web applications.
                            </p>
                            <p>
                                I focus on clean UI, smooth animations, and performance-driven development. My passion lies in creating web experiences that not only look great but also perform flawlessly across all devices.
                            </p>
                            <p>
                                With a strong foundation in modern web technologies, I continuously strive to learn and implement the latest trends in frontend development to deliver high-quality digital solutions.
                            </p>
                        </div>
                    </motion.div>

                    {/* Cyber Metric Grid */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="grid grid-cols-2 gap-4 sm:gap-6"
                    >
                        {STATS.map((stat) => (
                            <div
                                key={stat.hex}
                                className="relative bg-white/85 dark:bg-black/75 border border-gray-200 dark:border-[#00ff41]/25 p-5 sm:p-6 rounded-xl text-center shadow-md hover:border-primary dark:hover:border-[#00ff41]/60 hover:shadow-[0_0_25px_rgba(0,255,65,0.1)] transition-all duration-300 group overflow-hidden"
                            >
                                <span className="absolute top-2 left-2.5 font-mono text-[10px] text-primary/70 dark:text-cyan-400/70 font-bold">
                                    [{stat.hex}]
                                </span>
                                <h3 className="text-3xl md:text-4xl font-black font-mono text-[var(--primary)] mt-2 mb-1.5 group-hover:scale-110 transition-transform duration-300">
                                    {stat.number}
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 uppercase tracking-wider font-mono font-medium transition-colors duration-300">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
