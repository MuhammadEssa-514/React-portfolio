'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Phone, Send, Upload, X, FileText, CheckCircle2, AlertCircle, Loader2, Radio } from 'lucide-react';

export default function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '', mobileNumber: '', whatsappNumber: '' });
    const [files, setFiles] = useState<File[]>([]);
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const contactInfo = [
        {
            code: 'CH_01',
            icon: <Phone className="w-5 h-5" />,
            label: 'WhatsApp',
            value: '+92 355 5915756',
            href: 'https://wa.me/923555915756',
            color: 'bg-green-500/15 text-green-400 border-green-500/40'
        },
        {
            code: 'CH_02',
            icon: <Mail className="w-5 h-5" />,
            label: 'Email',
            value: 'muhammadessa1514@gmail.com',
            href: 'mailto:muhammadessa1514@gmail.com',
            color: 'bg-red-500/15 text-red-400 border-red-500/40'
        },
        {
            code: 'CH_03',
            icon: <MapPin className="w-5 h-5" />,
            label: 'Location',
            value: 'Gilgit, Pakistan',
            href: '#',
            color: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/40'
        }
    ];

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const newFiles = Array.from(e.target.files);
            setFiles(prev => [...prev, ...newFiles]);
        }
    };

    const removeFile = (index: number) => {
        setFiles(prev => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');
        setErrorMessage('');

        try {
            const data = new FormData();
            data.append('name', formData.name);
            data.append('email', formData.email);
            data.append('message', formData.message);
            data.append('mobileNumber', formData.mobileNumber);
            data.append('whatsappNumber', formData.whatsappNumber);
            files.forEach(file => data.append('files', file));

            const response = await fetch('/api/contact', {
                method: 'POST',
                body: data,
            });

            const result = await response.json();

            if (response.ok) {
                setStatus('success');
                setFormData({ name: '', email: '', message: '', mobileNumber: '', whatsappNumber: '' });
                setFiles([]);
            } else {
                throw new Error(result.error || 'Something went wrong');
            }
        } catch (err: any) {
            setStatus('error');
            setErrorMessage(err.message);
        }
    };

    return (
        <section id="contact" className="py-16 md:py-20 relative z-10 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded border border-primary/30 bg-primary/10 font-mono text-[11px] font-bold tracking-widest text-primary uppercase">
                        <Radio size={12} className="animate-pulse" />
                        // MODULE_06 :: ENCRYPTED_UPLINK
                    </div>
                    <h2 className="text-3xl md:text-5xl font-extrabold mb-3 text-gray-900 dark:text-white">
                        Let&apos;s <span className="text-[var(--primary)] font-mono">Connect</span>
                    </h2>
                    <div className="h-1 w-24 bg-[var(--primary)] mx-auto rounded-full mb-4" />
                    <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto text-xs md:text-sm">
                        Have a project in mind or just want to chat? Send me a message and I&apos;ll get back to you within 24 hours.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-5 gap-6 items-start">
                    {/* Contact Details Column */}
                    <div className="lg:col-span-2 space-y-3.5">
                        {contactInfo.map((item, index) => (
                            <motion.a
                                key={item.label}
                                href={item.href}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.08 }}
                                viewport={{ once: true }}
                                className="group relative flex items-center p-3.5 bg-white/85 dark:bg-black/80 backdrop-blur-md rounded-xl border border-primary/30 dark:border-[#00ff41]/30 hover:border-[var(--primary)] hover:-translate-y-0.5 transition-all shadow-md"
                            >
                                <span className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-primary dark:border-[#00ff41] group-hover:border-[var(--primary)] transition-colors pointer-events-none" />
                                <div className={`w-10 h-10 rounded-lg border ${item.color} flex items-center justify-center group-hover:scale-105 transition-transform shrink-0`}>
                                    {item.icon}
                                </div>
                                <div className="ml-3.5 min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-2 font-mono">
                                        <p className="text-[10px] font-bold text-gray-500 dark:text-cyan-400/85 uppercase tracking-widest">
                                            {item.label}
                                        </p>
                                        <span className="text-[9px] text-primary/70 dark:text-[#00ff41]/70 font-bold">
                                            [{item.code}]
                                        </span>
                                    </div>
                                    <p className="text-xs md:text-sm font-bold text-gray-900 dark:text-white mt-0.5 truncate break-all group-hover:text-[var(--primary)] transition-colors">
                                        {item.value}
                                    </p>
                                </div>
                            </motion.a>
                        ))}

                        {/* Operator Availability Card */}
                        <div className="relative p-5 bg-white/85 dark:bg-black/80 backdrop-blur-md border border-primary/35 dark:border-[#00ff41]/35 rounded-xl shadow-lg overflow-hidden">
                            <span className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-primary dark:border-[#00ff41] pointer-events-none" />
                            <span className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-primary dark:border-[#00ff41] pointer-events-none" />

                            <div className="flex items-center justify-between font-mono text-[10px] text-primary dark:text-[#00ff41] mb-2 pb-2 border-b border-gray-200 dark:border-[#00ff41]/20">
                                <span className="font-bold">OPERATOR_STATUS</span>
                                <span className="flex items-center gap-1.5 font-bold">
                                    <span className="w-2 h-2 bg-[#00ff41] rounded-full animate-pulse" />
                                    ONLINE
                                </span>
                            </div>

                            <h3 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white mb-1.5">
                                Available for Hire
                            </h3>
                            <p className="text-xs leading-relaxed text-gray-600 dark:text-gray-400 mb-3">
                                I specialize in crafting high-end, high-performance web applications with a focus on UI/UX excellence.
                            </p>
                            <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#00ff41]/10 border border-[#00ff41]/35 rounded font-mono text-[10px] font-bold text-green-700 dark:text-[#00ff41]">
                                <span className="w-1.5 h-1.5 bg-[#00ff41] rounded-full animate-ping" />
                                OPEN FOR NEW PROJECTS
                            </div>
                        </div>
                    </div>

                    {/* Encrypted Transmission Terminal Form */}
                    <div className="lg:col-span-3">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.96 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="bg-white/85 dark:bg-black/85 backdrop-blur-md rounded-xl border border-primary/35 dark:border-[#00ff41]/40 shadow-xl relative overflow-hidden"
                        >
                            {/* Corner HUD Ticks */}
                            <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-primary dark:border-[#00ff41] z-20 pointer-events-none" />
                            <span className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-primary dark:border-[#00ff41] z-20 pointer-events-none" />

                            {/* Terminal Window Header */}
                            <div className="flex items-center justify-between px-4 py-2.5 bg-gray-100/90 dark:bg-[#051009] border-b border-gray-200 dark:border-[#00ff41]/20 font-mono text-[10px] sm:text-xs">
                                <span className="font-bold text-gray-800 dark:text-[#00ff41] flex items-center gap-2 truncate">
                                    <span className="w-2 h-2 rounded-full bg-primary dark:bg-[#00ff41] animate-pulse shrink-0" />
                                    root@essa:~/uplink/transmit.sh
                                </span>
                                <span className="text-cyan-600 dark:text-cyan-400/85 font-bold shrink-0">
                                    AES-256 // TLSv1.3
                                </span>
                            </div>

                            <div className="p-4 sm:p-6">
                                <AnimatePresence mode="wait">
                                    {status === 'success' ? (
                                        <motion.div
                                            key="success"
                                            initial={{ opacity: 0, scale: 0.85 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="text-center py-8 font-mono"
                                        >
                                            <div className="w-12 h-12 bg-[#00ff41]/15 border border-[#00ff41]/40 text-[#00ff41] rounded-xl flex items-center justify-center mx-auto mb-3">
                                                <CheckCircle2 className="w-6 h-6" />
                                            </div>
                                            <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-[#00ff41] mb-1">
                                                [ TRANSMISSION_DELIVERED ]
                                            </h3>
                                            <p className="text-xs text-gray-600 dark:text-gray-400 mb-5">
                                                Thank you for reaching out. I&apos;ll get back to you shortly.
                                            </p>
                                            <button
                                                onClick={() => setStatus('idle')}
                                                className="px-5 py-2 bg-[var(--primary)] text-white rounded-lg text-xs font-bold hover:bg-[var(--accent)] transition-all cursor-pointer"
                                            >
                                                [ NEW_TRANSMISSION ]
                                            </button>
                                        </motion.div>
                                    ) : (
                                        <form key="form" onSubmit={handleSubmit} className="space-y-3.5">
                                            <div className="grid md:grid-cols-2 gap-3">
                                                <input
                                                    required
                                                    type="text"
                                                    value={formData.name}
                                                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                                    placeholder="Your Name *"
                                                    className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 dark:bg-[#050c08] border border-gray-200 dark:border-[#00ff41]/25 focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)]/50 outline-none text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all text-xs font-mono"
                                                />
                                                <input
                                                    required
                                                    type="email"
                                                    value={formData.email}
                                                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                                                    placeholder="Your Email *"
                                                    className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 dark:bg-[#050c08] border border-gray-200 dark:border-[#00ff41]/25 focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)]/50 outline-none text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all text-xs font-mono"
                                                />
                                                <input
                                                    required
                                                    type="number"
                                                    value={formData.mobileNumber}
                                                    onChange={(e) => setFormData(prev => ({ ...prev, mobileNumber: e.target.value }))}
                                                    placeholder="Your Mobile Number *"
                                                    className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 dark:bg-[#050c08] border border-gray-200 dark:border-[#00ff41]/25 focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)]/50 outline-none text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all text-xs font-mono"
                                                />
                                                <input
                                                    required
                                                    type="number"
                                                    value={formData.whatsappNumber}
                                                    onChange={(e) => setFormData(prev => ({ ...prev, whatsappNumber: e.target.value }))}
                                                    placeholder="WhatsApp Number *"
                                                    className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 dark:bg-[#050c08] border border-gray-200 dark:border-[#00ff41]/25 focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)]/50 outline-none text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all text-xs font-mono"
                                                />
                                            </div>

                                            <textarea
                                                required
                                                rows={3}
                                                value={formData.message}
                                                onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                                                placeholder="Your Message * (Tell me about your project...)"
                                                className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 dark:bg-[#050c08] border border-gray-200 dark:border-[#00ff41]/25 focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)]/50 outline-none text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all text-xs font-mono"
                                            />

                                            {/* File Upload Section */}
                                            <div className="space-y-1.5">
                                                <div
                                                    onClick={() => fileInputRef.current?.click()}
                                                    className="group cursor-pointer border border-dashed border-gray-300 dark:border-[#00ff41]/30 rounded-lg py-2.5 px-3 text-center hover:border-[var(--primary)] bg-gray-50 dark:bg-[#050c08] flex items-center justify-center gap-2 transition-all"
                                                >
                                                    <input
                                                        type="file"
                                                        multiple
                                                        ref={fileInputRef}
                                                        className="hidden"
                                                        onChange={handleFileChange}
                                                        accept="image/*,audio/*,.pdf,.doc,.docx"
                                                    />
                                                    <Upload className="w-4 h-4 text-gray-400 group-hover:text-[var(--primary)] transition-colors" />
                                                    <p className="text-xs font-mono text-gray-600 dark:text-gray-300">
                                                        &gt; ATTACH_PAYLOAD <span className="text-[10px] text-gray-400 dark:text-cyan-400/80">(Optional - Max 10MB)</span>
                                                    </p>
                                                </div>

                                                {files.length > 0 && (
                                                    <div className="flex flex-wrap gap-1.5 mt-2">
                                                        {files.map((file, i) => (
                                                            <motion.div
                                                                initial={{ scale: 0.8, opacity: 0 }}
                                                                animate={{ scale: 1, opacity: 1 }}
                                                                key={i}
                                                                className="flex items-center gap-1 px-2.5 py-0.5 bg-primary/10 text-[var(--primary)] rounded font-mono text-[10px] font-bold border border-primary/30"
                                                            >
                                                                <FileText className="w-3 h-3" />
                                                                <span className="max-w-[120px] truncate">{file.name}</span>
                                                                <button type="button" onClick={() => removeFile(i)} className="hover:text-red-500 transition-colors cursor-pointer">
                                                                    <X className="w-3 h-3" />
                                                                </button>
                                                            </motion.div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>

                                            {status === 'error' && (
                                                <div className="flex items-center gap-2.5 p-2.5 bg-red-500/10 text-red-400 rounded-lg text-xs font-mono border border-red-500/30">
                                                    <AlertCircle className="w-4 h-4 shrink-0" />
                                                    <p>{errorMessage}</p>
                                                </div>
                                            )}

                                            <button
                                                type="submit"
                                                disabled={status === 'loading'}
                                                className="w-full py-3 bg-[var(--primary)] hover:bg-[var(--accent)] text-white font-mono font-bold text-xs md:text-sm tracking-wider rounded-lg shadow-lg hover:scale-[1.005] active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer group"
                                            >
                                                {status === 'loading' ? (
                                                    <Loader2 className="w-4 h-4 animate-spin" />
                                                ) : (
                                                    <>
                                                        <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                                        [ TRANSMIT_MESSAGE ]
                                                    </>
                                                )}
                                            </button>
                                        </form>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
