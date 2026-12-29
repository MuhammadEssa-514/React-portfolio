'use client';

import { motion } from 'framer-motion';
import { Cpu, Code2, Layers } from 'lucide-react';

const codingSkills = [
    { code: 'MOD_01', name: 'HTML', level: 90 },
    { code: 'MOD_02', name: 'CSS', level: 80 },
    { code: 'MOD_03', name: 'JavaScript', level: 70 },
    { code: 'MOD_04', name: 'React', level: 75 },
];

const professionalSkills = [
    { code: 'OPS_01', name: 'Excel', level: 95 },
    { code: 'OPS_02', name: 'UI-UX Designing (Figma)', level: 72 },
    { code: 'OPS_03', name: 'Github', level: 88 },
    { code: 'OPS_04', name: 'Editing', level: 83 },
];

export default function Skills() {
    return (
        <section id="skills" className="py-20 relative z-10 bg-transparent">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center mb-14"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded border border-primary/30 bg-primary/10 font-mono text-[11px] font-bold tracking-widest text-primary uppercase">
                        <Cpu size={12} />
                        // MODULE_03 :: TECH_ARSENAL
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
                        My <span className="text-[var(--primary)] font-mono">Skills</span>
                    </h2>
                    <div className="h-1 w-24 bg-[var(--primary)] mx-auto rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                    {/* Coding Skills Column */}
                    <div className="relative rounded-xl border border-gray-200 dark:border-[#00ff41]/25 bg-white/80 dark:bg-black/80 backdrop-blur-md p-6 sm:p-7 shadow-xl">
                        <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-primary dark:border-[#00ff41] pointer-events-none" />
                        <span className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-primary dark:border-[#00ff41] pointer-events-none" />

                        <div className="flex items-center justify-between border-b border-gray-200 dark:border-[#00ff41]/20 pb-3 mb-6">
                            <h3 className="text-lg sm:text-xl font-bold font-mono text-gray-900 dark:text-white flex items-center gap-2">
                                <Code2 size={18} className="text-[var(--primary)]" />
                                CODING_CORE
                            </h3>
                            <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-primary/10 text-primary dark:text-[#00ff41] border border-primary/25">
                                4_MODULES
                            </span>
                        </div>
                        <div className="space-y-6">
                            {codingSkills.map((skill, index) => (
                                <SkillItem key={skill.name} skill={skill} index={index} />
                            ))}
                        </div>
                    </div>

                    {/* Professional Skills Column */}
                    <div className="relative rounded-xl border border-gray-200 dark:border-[#00ff41]/25 bg-white/80 dark:bg-black/80 backdrop-blur-md p-6 sm:p-7 shadow-xl">
                        <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-primary dark:border-[#00ff41] pointer-events-none" />
                        <span className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-primary dark:border-[#00ff41] pointer-events-none" />

                        <div className="flex items-center justify-between border-b border-gray-200 dark:border-[#00ff41]/20 pb-3 mb-6">
                            <h3 className="text-lg sm:text-xl font-bold font-mono text-gray-900 dark:text-white flex items-center gap-2">
                                <Layers size={18} className="text-[var(--primary)]" />
                                OPS_TOOLING
                            </h3>
                            <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-primary/10 text-primary dark:text-[#00ff41] border border-primary/25">
                                4_MODULES
                            </span>
                        </div>
                        <div className="space-y-6">
                            {professionalSkills.map((skill, index) => (
                                <SkillItem key={skill.name} skill={skill} index={index} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function SkillItem({ skill, index }: { skill: { code: string; name: string; level: number }; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            viewport={{ once: true }}
            className="relative"
        >
            <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-primary/75 dark:text-cyan-400/80 font-bold">
                        [{skill.code}]
                    </span>
                    <span className="font-bold text-sm sm:text-base text-gray-900 dark:text-white">
                        {skill.name}
                    </span>
                </div>
                <span className="font-mono text-xs sm:text-sm font-bold text-[var(--primary)]">
                    {skill.level}%
                </span>
            </div>
            <div className="h-2.5 bg-gray-100 dark:bg-black/80 border border-primary/40 rounded-sm p-[2px] overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                    viewport={{ once: true }}
                    className="h-full rounded-xs bg-[var(--primary)] shadow-[0_0_10px_var(--primary)]"
                />
            </div>
        </motion.div>
    );
}
