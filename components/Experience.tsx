'use client';

import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';

const experiences = [
    {
        code: 'EXP_01',
        company: 'WAPDA',
        role: 'Microsoft-Excel',
        date: '2017',
        current: false,
        description: 'I have three months experience in microsoft-excel and I also work at least one month 15 days as a data operator with "WAPDA".'
    },
    {
        code: 'EXP_02',
        company: 'Gilgit Marketers "GB Marketers"',
        role: 'SEO - Search-Engine-Optimization',
        date: '2022',
        current: false,
        description: 'I complete the three month course of SEO Search Engine Optimization in technical college chilmis with Gilgit Marketers "GB Marketers".'
    },
    {
        code: 'EXP_03',
        company: 'North Aims Technology',
        role: 'Frontend-Web-Development',
        date: '2023-Continue',
        current: true,
        description: 'I work seven months with NAT "North Aims Techology" as a junier web developer and I also complete three month interenship with "IT" department Gilgit.'
    }
];

export default function Experience() {
    return (
        <section id="experience" className="w-full mt-10 md:mt-0 min-w-0">
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 dark:border-[#00ff41]/25 pb-3 mb-6"
            >
                <h2 className="text-lg sm:text-2xl font-bold font-mono text-gray-900 dark:text-white flex items-center gap-2">
                    <Briefcase size={18} className="text-[var(--primary)] shrink-0" />
                    <span>FIELD_OPERATIONS</span>
                </h2>
                <span className="font-mono text-[10px] px-2.5 py-0.5 rounded bg-primary/10 text-primary dark:text-[#00ff41] border border-primary/25 shrink-0">
                    3_DEPLOYMENTS
                </span>
            </motion.div>

            <div className="relative border-l-2 border-primary/40 dark:border-[#00ff41]/35 ml-1.5 sm:ml-4 space-y-5 pl-5 sm:pl-7 pb-2">
                {experiences.map((exp, index) => (
                    <motion.div
                        key={exp.code}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: index * 0.08 }}
                        viewport={{ once: true }}
                        className="relative group min-w-0"
                    >
                        {/* Glowing Timeline Node */}
                        <div className="absolute top-4 -left-[27px] sm:-left-[35px] w-3 h-3 sm:w-3.5 sm:h-3.5 bg-[var(--primary)] rounded-full ring-4 ring-white dark:ring-black shadow-[0_0_12px_var(--primary)] z-10" />

                        <div className="relative p-3.5 sm:p-5 border border-primary/35 dark:border-[#00ff41]/45 rounded-xl bg-white/85 dark:bg-black/85 backdrop-blur-md shadow-[0_0_16px_rgba(0,255,65,0.08)] hover:-translate-y-1 hover:bg-primary/5 dark:hover:bg-primary/10 hover:border-[var(--primary)] hover:shadow-[0_0_24px_rgba(var(--primary),0.25)] transition-all duration-300 overflow-hidden min-w-0">
                            <span className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-primary dark:border-[#00ff41] group-hover:border-[var(--primary)] transition-colors pointer-events-none" />
                            <span className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-primary dark:border-[#00ff41] group-hover:border-[var(--primary)] transition-colors pointer-events-none" />
                            <span className="absolute bottom-1.5 right-3 font-mono text-[9px] text-[var(--primary)] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                                &gt; OP_LOGGED
                            </span>

                            <div className="flex flex-wrap items-center justify-between gap-2 mb-2 font-mono">
                                <span className="inline-flex items-center text-[11px] font-bold text-[var(--primary)] transition-colors">
                                    <Calendar className="w-3.5 h-3.5 mr-1.5 shrink-0" />
                                    {exp.date}
                                </span>
                                <div className="flex items-center gap-1.5">
                                    {exp.current && (
                                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#00ff41]/15 text-[#00ff41] border border-[#00ff41]/40 animate-pulse">
                                            ACTIVE
                                        </span>
                                    )}
                                    <span className="text-[10px] text-cyan-600 dark:text-cyan-400/85 font-bold">
                                        [{exp.code}]
                                    </span>
                                </div>
                            </div>

                            <h3 className="text-sm sm:text-lg font-bold text-gray-900 dark:text-white mb-1 group-hover:text-[var(--primary)] transition-colors break-words">
                                {exp.role}
                            </h3>
                            <div className="font-mono text-[11px] text-cyan-600 dark:text-cyan-400/85 mb-2 break-words">
                                // {exp.company}
                            </div>

                            <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm leading-relaxed break-words">
                                {exp.description}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
