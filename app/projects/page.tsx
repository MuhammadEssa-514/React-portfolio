'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, X, ChevronLeft, ChevronRight, Layers, Eye, Terminal } from 'lucide-react';
import { projects, type Project } from '@/data/projects';

const categories = ['ALL', 'DASHBOARD', 'PAGES', 'FORMS', 'APP'];

export default function Projects() {
    const [activeCategory, setActiveCategory] = useState('ALL');
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [portalReady, setPortalReady] = useState(false);

    useEffect(() => {
        setPortalReady(true);
    }, []);

    useEffect(() => {
        if (!selectedProject) return;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = prevOverflow;
        };
    }, [selectedProject]);

    const filteredProjects = activeCategory === 'ALL'
        ? projects
        : projects.filter(p => p.category === activeCategory);

    const openProject = (project: Project) => {
        setSelectedProject(project);
        setCurrentImageIndex(0);
    };

    const nextImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (!selectedProject) return;
        setCurrentImageIndex((prev) => (prev + 1) % selectedProject.images.length);
    };

    const prevImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (!selectedProject) return;
        setCurrentImageIndex((prev) => (prev - 1 + selectedProject.images.length) % selectedProject.images.length);
    };

    return (
        <main className="min-h-screen relative bg-transparent selection:bg-[var(--primary)] selection:text-white">

            {/* Project Modal / Gallery (Portaled to document.body so it ALWAYS centers in viewport) */}
            {portalReady &&
                createPortal(
                    <AnimatePresence>
                        {selectedProject && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md"
                                onClick={() => setSelectedProject(null)}
                            >
                                <motion.div
                                    initial={{ scale: 0.94, y: 12, opacity: 0 }}
                                    animate={{ scale: 1, y: 0, opacity: 1 }}
                                    exit={{ scale: 0.94, y: 12, opacity: 0 }}
                                    className="bg-[#040906] border border-[#00ff41]/50 w-full max-w-5xl rounded-xl overflow-hidden shadow-[0_0_55px_rgba(0,255,65,0.2)] flex flex-col max-h-[88vh] font-mono"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    {/* Top Terminal Bar */}
                                    <div className="flex items-center justify-between px-4 py-2.5 bg-[#06120b] border-b border-[#00ff41]/25 shrink-0 gap-3">
                                        <div className="flex items-center gap-2 min-w-0">
                                            <span className="w-2 h-2 rounded-full bg-[#00ff41] animate-pulse shrink-0" />
                                            <span className="text-[11px] sm:text-xs font-bold tracking-wider text-[#00ff41] truncate">
                                                OP_INSPECT // {selectedProject.title}
                                            </span>
                                        </div>
                                        <button
                                            onClick={() => setSelectedProject(null)}
                                            className="p-1.5 rounded border border-[#00ff41]/30 text-[#00ff41] hover:bg-[#00ff41] hover:text-black transition-colors cursor-pointer shrink-0"
                                            aria-label="Close project modal"
                                        >
                                            <X size={16} />
                                        </button>
                                    </div>

                                    <div className="flex flex-col md:flex-row flex-1 min-h-0 overflow-hidden">
                                        {/* Image Gallery Section */}
                                        <div className="md:w-3/5 bg-black relative flex items-center justify-center p-3 sm:p-4">
                                            <div className="relative w-full h-[240px] sm:h-[320px] md:h-[430px] rounded-lg overflow-hidden border border-[#00ff41]/15">
                                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                                <img
                                                    src={selectedProject.images[currentImageIndex]}
                                                    alt={selectedProject.title}
                                                    className="w-full h-full object-contain"
                                                />
                                            </div>

                                            {selectedProject.images.length > 1 && (
                                                <>
                                                    <button
                                                        onClick={prevImage}
                                                        className="absolute left-4 p-2 rounded-full bg-black/70 border border-[#00ff41]/40 hover:bg-[#00ff41] hover:text-black text-[#00ff41] transition-all cursor-pointer"
                                                    >
                                                        <ChevronLeft size={20} />
                                                    </button>
                                                    <button
                                                        onClick={nextImage}
                                                        className="absolute right-4 p-2 rounded-full bg-black/70 border border-[#00ff41]/40 hover:bg-[#00ff41] hover:text-black text-[#00ff41] transition-all cursor-pointer"
                                                    >
                                                        <ChevronRight size={20} />
                                                    </button>

                                                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                                                        {selectedProject.images.map((_, idx) => (
                                                            <div
                                                                key={idx}
                                                                className={`h-1.5 rounded-full transition-all ${idx === currentImageIndex ? 'bg-[#00ff41] w-5' : 'bg-white/40 w-1.5'}`}
                                                            />
                                                        ))}
                                                    </div>
                                                </>
                                            )}
                                        </div>

                                        {/* Details Section */}
                                        <div className="md:w-2/5 p-5 sm:p-6 overflow-y-auto bg-[#050c08] border-t md:border-t-0 md:border-l border-[#00ff41]/20 flex flex-col">
                                            <span className="text-cyan-400 text-[10px] font-bold tracking-widest uppercase mb-1.5 block">
                                                [{selectedProject.category}]
                                            </span>
                                            <h2 className="text-xl sm:text-2xl font-bold text-white leading-tight mb-3">
                                                {selectedProject.title}
                                            </h2>
                                            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-5 font-sans">
                                                {selectedProject.fullDescription || selectedProject.description}
                                            </p>

                                            <div className="mb-6">
                                                <h4 className="text-[11px] font-bold text-[#00ff41] uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                                                    <Layers size={13} /> TECH_STACK
                                                </h4>
                                                <div className="flex flex-wrap gap-1.5">
                                                    {selectedProject.techStack.map((tech) => (
                                                        <span
                                                            key={tech}
                                                            className="px-2.5 py-1 bg-[#00ff41]/10 border border-[#00ff41]/25 rounded text-[11px] font-medium text-[#00ff41]"
                                                        >
                                                            {tech}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="flex gap-3 mt-auto pt-2">
                                                <a
                                                    href={selectedProject.demoLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex-1 py-2.5 bg-[var(--primary)] text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[var(--accent)] transition-all"
                                                >
                                                    <ExternalLink size={14} /> LIVE_DEMO
                                                </a>
                                                <a
                                                    href={selectedProject.repoLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex-1 py-2.5 bg-white/10 border border-white/15 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-white/20 transition-all"
                                                >
                                                    <Github size={14} /> SOURCE
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            </motion.div>
                        )}
                    </AnimatePresence>,
                    document.body
                )}

            <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-10 max-w-[1440px] mx-auto min-h-screen">
                <div className="text-center mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded border border-primary/30 bg-primary/10 font-mono text-[11px] font-bold tracking-widest text-primary uppercase">
                            <Terminal size={12} />
                            // DEPLOYMENTS :: ACTIVE_SYSTEMS
                        </div>
                        <h1 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight text-gray-900 dark:text-white">
                            Selected <span className="text-[var(--primary)] font-mono">Works</span>
                        </h1>
                        <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-400 text-base sm:text-lg mb-8">
                            A curated selection of my finest web development projects.
                            Click on any project to explore the full gallery.
                        </p>
                    </motion.div>

                    {/* Filter Tabs */}
                    <div className="flex flex-wrap justify-center gap-2.5 font-mono">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-5 py-2 rounded-lg text-xs sm:text-sm font-bold tracking-wider transition-all duration-300 cursor-pointer ${activeCategory === cat
                                    ? 'bg-[var(--primary)] text-white shadow-lg shadow-[var(--primary)]/25 scale-105'
                                    : 'bg-white/80 text-gray-700 border border-gray-200 hover:border-primary dark:bg-black/70 dark:text-[#00ff41]/80 dark:border-[#00ff41]/25 dark:hover:border-[#00ff41] dark:hover:text-[#00ff41]'
                                    }`}
                            >
                                [{cat}]
                            </button>
                        ))}
                    </div>
                </div>

                {/* Projects Grid (4 compact cards per row on desktop >=1024px) */}
                <motion.div
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    <AnimatePresence mode='popLayout'>
                        {filteredProjects.map((project, index) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.94 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.94 }}
                                transition={{ duration: 0.25 }}
                                key={project.id}
                                className="group relative bg-white/80 dark:bg-black/80 backdrop-blur-md border border-gray-200 dark:border-[#00ff41]/25 rounded-xl overflow-hidden shadow-lg hover:border-primary dark:hover:border-[#00ff41]/75 hover:shadow-[0_0_25px_rgba(0,255,65,0.12)] transition-all duration-300 hover:-translate-y-1.5 cursor-pointer flex flex-col"
                                onClick={() => openProject(project)}
                            >
                                {/* Corner HUD Ticks */}
                                <span className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-primary dark:border-[#00ff41] z-30 pointer-events-none" />
                                <span className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-primary dark:border-[#00ff41] z-30 pointer-events-none" />

                                {/* Mini Terminal Strip */}
                                <div className="flex items-center justify-between px-3 py-1.5 bg-gray-100/90 dark:bg-[#051009] border-b border-gray-200 dark:border-[#00ff41]/20 font-mono text-[10px]">
                                    <span className="font-bold text-primary dark:text-[#00ff41]">
                                        OP_{String(index + 1).padStart(2, '0')} // {project.category}
                                    </span>
                                    <span className="text-cyan-600 dark:text-cyan-400/80 font-bold">
                                        {project.images.length} IMG
                                    </span>
                                </div>

                                {/* Thumbnail Image */}
                                <div className="aspect-[16/9] relative overflow-hidden bg-gray-100 dark:bg-gray-900">
                                    <div className="absolute inset-0 bg-black/15 group-hover:bg-black/60 transition-colors z-10" />
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={project.images[0]}
                                        alt={project.title}
                                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                                    />

                                    {/* Hover Action */}
                                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-250 flex items-center justify-center z-20 font-mono">
                                        <span className="px-3.5 py-1.5 bg-black/90 border border-[#00ff41] text-[#00ff41] rounded text-xs font-bold flex items-center gap-1.5 shadow-lg">
                                            <Eye size={14} /> INSPECT
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-3.5 flex-1 flex flex-col justify-between">
                                    <div>
                                        <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-1.5 group-hover:text-[var(--primary)] transition-colors line-clamp-1">
                                            {project.title}
                                        </h3>
                                        <p className="text-gray-600 dark:text-gray-400 text-xs leading-relaxed mb-3 line-clamp-2">
                                            {project.description}
                                        </p>
                                    </div>

                                    {/* Tech Stack Preview */}
                                    <div className="flex flex-wrap gap-1.5 mt-auto pt-2 border-t border-gray-100 dark:border-[#00ff41]/15 font-mono">
                                        {project.techStack.slice(0, 3).map((tech) => (
                                            <span key={tech} className="text-[10px] font-bold text-primary dark:text-[#00ff41]/90 bg-primary/10 dark:bg-[#00ff41]/10 border border-primary/20 dark:border-[#00ff41]/25 px-2 py-0.5 rounded">
                                                {tech}
                                            </span>
                                        ))}
                                        {project.techStack.length > 3 && (
                                            <span className="text-[10px] font-bold text-gray-500 dark:text-cyan-400 bg-gray-100 dark:bg-cyan-400/10 border border-gray-200 dark:border-cyan-400/25 px-2 py-0.5 rounded">
                                                +{project.techStack.length - 3}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </section>

            <Footer />
        </main>
    );
}
