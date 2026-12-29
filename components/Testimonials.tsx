'use client';

import { motion } from 'framer-motion';
import { Star, Quote, ShieldCheck } from 'lucide-react';

const testimonials = [
    {
        code: 'SIG_01',
        initials: 'SK',
        name: 'Saifullah Khan',
        role: 'Senior Project Manager @ WAPDA',
        content: 'Muhammad is one of the most dedicated developers I have worked with. His attention to detail in data operations and Excel automation is top-notch.',
        rating: 5
    },
    {
        code: 'SIG_02',
        initials: 'SA',
        name: 'Sarah Ahmed',
        role: 'CEO @ GB Marketers',
        content: 'Exceptional SEO and Frontend skills. He helped us optimize our platform and the user experience reached a completely new level of professional polish.',
        rating: 5
    },
    {
        code: 'SIG_03',
        initials: 'JD',
        name: 'John Doe',
        role: 'Tech Lead @ North Aims Technology',
        content: 'A fast learner with a passion for premium UI. His ability to implement complex interactive components like custom cursors is impressive.',
        rating: 5
    }
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="py-20 relative overflow-hidden bg-transparent">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-14">
                    <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded border border-primary/30 bg-primary/10 font-mono text-[11px] font-bold tracking-widest text-primary uppercase">
                        <ShieldCheck size={12} />
                        // MODULE_05 :: PEER_ENDORSEMENTS
                    </div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white"
                    >
                        What People <span className="text-[var(--primary)] font-mono">Say</span>
                    </motion.h2>
                    <div className="h-1 w-24 bg-[var(--primary)] mx-auto rounded-full mb-4" />
                    <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
                        Trusted by industry leaders and managers across diverse technical projects.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                    {testimonials.map((item, index) => (
                        <motion.div
                            key={item.code}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, delay: index * 0.08 }}
                            viewport={{ once: true }}
                            className="bg-white/85 dark:bg-black/80 backdrop-blur-xl border border-primary/30 dark:border-[#00ff41]/30 rounded-xl relative group overflow-hidden shadow-lg hover:-translate-y-1.5 hover:border-[var(--primary)] hover:bg-primary/5 dark:hover:bg-primary/10 transition-all duration-300 flex flex-col justify-between"
                        >
                            {/* Corner HUD Ticks */}
                            <span className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-primary dark:border-[#00ff41] group-hover:border-[var(--primary)] transition-colors pointer-events-none" />
                            <span className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-primary dark:border-[#00ff41] group-hover:border-[var(--primary)] transition-colors pointer-events-none" />

                            {/* Mini Terminal Header */}
                            <div className="flex items-center justify-between px-4 py-2 bg-gray-100/90 dark:bg-[#051009] border-b border-gray-200 dark:border-[#00ff41]/20 font-mono text-[10px]">
                                <span className="font-bold text-primary dark:text-[#00ff41]">
                                    {item.code} // ENDORSEMENT
                                </span>
                                <span className="text-cyan-600 dark:text-cyan-400/85 font-bold">
                                    VERIFIED
                                </span>
                            </div>

                            <div className="p-5 sm:p-6 relative flex-1 flex flex-col justify-between">
                                <div className="absolute top-4 right-5 opacity-10 group-hover:opacity-25 transition-opacity pointer-events-none">
                                    <Quote className="w-10 h-10 text-[var(--primary)]" />
                                </div>

                                <div>
                                    <div className="flex gap-1 mb-4">
                                        {[...Array(item.rating)].map((_, i) => (
                                            <Star
                                                key={i}
                                                className="w-4 h-4"
                                                style={{ color: 'var(--primary)', fill: 'var(--primary)' }}
                                            />
                                        ))}
                                    </div>

                                    <p className="text-gray-700 dark:text-gray-300 mb-6 text-xs sm:text-sm italic leading-relaxed">
                                        &ldquo;{item.content}&rdquo;
                                    </p>
                                </div>

                                <div className="flex items-center gap-3.5 pt-3.5 border-t border-gray-100 dark:border-[#00ff41]/15">
                                    <div className="relative w-11 h-11 rounded-lg bg-black/90 border border-[var(--primary)]/50 flex items-center justify-center font-mono font-black text-sm text-[var(--primary)] shadow-md shrink-0">
                                        {item.initials}
                                        <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#00ff41] border-2 border-black" />
                                    </div>
                                    <div className="min-w-0">
                                        <h4 className="font-bold text-gray-900 dark:text-white text-sm group-hover:text-[var(--primary)] transition-colors truncate">
                                            {item.name}
                                        </h4>
                                        <p className="text-[10px] text-gray-500 dark:text-cyan-400/80 font-mono uppercase tracking-wider truncate">
                                            // {item.role}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
