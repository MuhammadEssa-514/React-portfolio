'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Eye, Award, CheckCircle, X, Download, Terminal } from 'lucide-react';
import ParticleBackground from "@/components/ParticleBackground";

import { type Certificate, certificates } from "@/data/certificates";

const categories = ['All', 'Frontend', 'CMS', 'Platform'];

export default function Certificates() {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
    const [portalReady, setPortalReady] = useState(false);

    useEffect(() => {
        setPortalReady(true);
    }, []);

    useEffect(() => {
        if (!selectedCert) return;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = prevOverflow;
        };
    }, [selectedCert]);

    const filteredCerts = selectedCategory === 'All'
        ? certificates
        : certificates.filter(c => c.category === selectedCategory);

    const handlePreview = (cert: Certificate) => {
        setSelectedCert(cert);
    };

    return (
        <main className="min-h-screen relative">

            {/* Modal for Certificate Viewing (Portaled to document.body so it ALWAYS centers in viewport) */}
            {portalReady &&
                createPortal(
                    <AnimatePresence>
                        {selectedCert && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md"
                                onClick={() => setSelectedCert(null)}
                            >
                                <motion.div
                                    initial={{ scale: 0.92, y: 12 }}
                                    animate={{ scale: 1, y: 0 }}
                                    exit={{ scale: 0.92, y: 12 }}
                                    className="relative max-w-3xl w-full max-h-[88vh] bg-[#040906] border border-[#00ff41]/50 rounded-xl overflow-hidden shadow-[0_0_50px_rgba(0,255,65,0.2)] flex flex-col font-mono"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    {/* Top Terminal Bar */}
                                    <div className="flex items-center justify-between px-4 py-2.5 bg-[#06120b] border-b border-[#00ff41]/25 shrink-0 gap-3">
                                        <div className="flex items-center gap-2 min-w-0">
                                            <span className="w-2 h-2 rounded-full bg-[#00ff41] animate-pulse shrink-0" />
                                            <span className="text-[11px] sm:text-xs font-bold tracking-wider text-[#00ff41] truncate">
                                                CERT_VERIFY // {selectedCert.title}
                                            </span>
                                        </div>
                                        <button
                                            onClick={() => setSelectedCert(null)}
                                            className="p-1.5 rounded border border-[#00ff41]/30 text-[#00ff41] hover:bg-[#00ff41] hover:text-black transition-colors cursor-pointer shrink-0"
                                            aria-label="Close certificate preview"
                                        >
                                            <X size={16} />
                                        </button>
                                    </div>

                                    {/* Certificate Viewer */}
                                    <div className="flex-1 overflow-auto bg-black/95 flex items-center justify-center p-2 sm:p-3">
                                        {selectedCert.type === 'image' ? (
                                            <img
                                                src={selectedCert.image}
                                                alt={selectedCert.title}
                                                className="w-full h-auto max-h-[62vh] object-contain rounded border border-[#00ff41]/20"
                                            />
                                        ) : (
                                            <div className="w-full h-[62vh] bg-gray-950 rounded border border-[#00ff41]/20 overflow-hidden">
                                                <iframe
                                                    src={selectedCert.file || selectedCert.image}
                                                    className="w-full h-full border-none"
                                                    title={selectedCert.title}
                                                />
                                            </div>
                                        )}
                                    </div>

                                    {/* Compact Footer Bar */}
                                    <div className="px-4 py-3 flex flex-wrap justify-between items-center gap-3 bg-[#050c08] border-t border-[#00ff41]/25 shrink-0">
                                        <div className="min-w-0">
                                            <h3 className="text-sm sm:text-base font-bold text-white truncate">{selectedCert.title}</h3>
                                            <p className="text-[11px] text-[#00ff41]/75">{selectedCert.issuer} // {selectedCert.date}</p>
                                        </div>
                                        <a
                                            href={selectedCert.verifyLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="px-4 py-2 bg-[var(--primary)] text-white rounded-lg text-xs font-bold hover:bg-[var(--accent)] transition-colors flex items-center gap-1.5 shrink-0"
                                        >
                                            VERIFY <ExternalLink size={14} />
                                        </a>
                                    </div>
                                </motion.div>
                            </motion.div>
                        )}
                    </AnimatePresence>,
                    document.body
                )}

            <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-10 max-w-[1440px] mx-auto min-h-screen">
                <div className="text-center mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded border border-primary/30 bg-primary/10 font-mono text-[11px] font-bold tracking-widest text-primary uppercase">
                            <Terminal size={12} />
                            // CREDENTIAL_VAULT :: VERIFIED_KEYS
                        </div>
                        <h1 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight text-gray-900 dark:text-white">
                            Professional <span className="text-[var(--primary)] font-mono">Certifications</span>
                        </h1>
                        <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-300 text-base sm:text-lg mb-8">
                            Verified credentials from top platforms demonstrating expertise in Web Development.
                        </p>
                    </motion.div>

                    {/* Categories */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-wrap justify-center gap-3 font-mono"
                    >
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-5 py-2 rounded-lg text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${selectedCategory === cat
                                    ? 'bg-[var(--primary)] text-white shadow-lg shadow-[var(--primary)]/30 scale-105'
                                    : 'bg-white/80 text-gray-700 border border-gray-200 hover:border-primary dark:bg-black/70 dark:text-[#00ff41]/80 dark:border-[#00ff41]/25 dark:hover:border-[#00ff41] dark:hover:text-[#00ff41]'
                                    }`}
                            >
                                [{cat}]
                            </button>
                        ))}
                    </motion.div>
                </div>

                {/* Certificates Grid (4 compact cards per row on desktop >=1024px with generous gap) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <AnimatePresence mode="popLayout">
                        {filteredCerts.map((cert, index) => (
                            <motion.div
                                key={cert.id}
                                layout
                                initial={{ opacity: 0, scale: 0.94 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.94 }}
                                transition={{ duration: 0.25 }}
                                className="group relative bg-white/80 dark:bg-black/75 backdrop-blur-md border border-gray-200 dark:border-[#00ff41]/25 rounded-xl overflow-hidden shadow-lg hover:border-primary dark:hover:border-[#00ff41]/75 hover:shadow-[0_0_28px_rgba(0,255,65,0.14)] transition-all duration-300 hover:-translate-y-1.5 flex flex-col"
                            >
                                {/* Corner HUD Ticks */}
                                <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-primary dark:border-[#00ff41] z-30 pointer-events-none" />
                                <span className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-primary dark:border-[#00ff41] z-30 pointer-events-none" />

                                {/* Mini Terminal Header Strip */}
                                <div className="flex items-center justify-between px-3.5 py-2 bg-gray-100/90 dark:bg-[#051009] border-b border-gray-200 dark:border-[#00ff41]/20 font-mono text-[10px]">
                                    <span className="font-bold text-primary dark:text-[#00ff41]">
                                        CERT_{String(index + 1).padStart(2, '0')} // {cert.type === 'pdf' ? 'PDF' : 'IMG'}
                                    </span>
                                    <span className="text-gray-500 dark:text-cyan-400/85 font-bold">{cert.date}</span>
                                </div>

                                {/* Image Area */}
                                <div className="relative aspect-[16/9] overflow-hidden bg-gray-100 dark:bg-gray-900 cursor-pointer" onClick={() => handlePreview(cert)}>
                                    <div className="absolute inset-0 bg-black/15 group-hover:bg-black/60 transition-colors z-10" />
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={cert.image}
                                        alt={cert.title}
                                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                                    />

                                    {/* Overlay Actions */}
                                    <div className="absolute inset-0 z-20 flex items-center justify-center gap-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-250 font-mono">
                                        <button
                                            onClick={(e) => { e.stopPropagation(); handlePreview(cert); }}
                                            className="px-3.5 py-1.5 bg-black/90 border border-[#00ff41] text-[#00ff41] rounded text-xs font-bold flex items-center gap-1.5 hover:bg-[#00ff41] hover:text-black transition-all shadow-lg cursor-pointer"
                                        >
                                            <Eye size={14} /> PREVIEW
                                        </button>
                                        <a
                                            href={cert.verifyLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={(e) => e.stopPropagation()}
                                            className="px-3.5 py-1.5 bg-[var(--primary)] text-white rounded text-xs font-bold flex items-center gap-1.5 hover:bg-[var(--accent)] transition-all shadow-lg"
                                        >
                                            <CheckCircle size={14} /> VERIFY
                                        </a>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-3.5 flex-1 flex flex-col justify-between">
                                    <div className="mb-2.5">
                                        <h3 className="text-sm font-bold text-gray-900 dark:text-white leading-snug group-hover:text-[var(--primary)] transition-colors line-clamp-2">
                                            {cert.title}
                                        </h3>
                                        <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1 font-mono">{cert.issuer}</p>
                                    </div>

                                    <div className="pt-2.5 border-t border-gray-100 dark:border-[#00ff41]/15 flex justify-between items-center font-mono">
                                        <span className="text-[10px] font-bold text-primary dark:text-cyan-400 bg-primary/10 dark:bg-cyan-400/10 px-2 py-0.5 rounded uppercase">
                                            {cert.category}
                                        </span>
                                        <span className="text-[10px] text-gray-500 dark:text-[#00ff41]/80 flex items-center gap-1">
                                            <Award size={11} /> VERIFIED
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </section>

            <Footer />
        </main>
    );
}
