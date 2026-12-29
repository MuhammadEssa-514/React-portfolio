'use client';

import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Testimonials from "@/components/Testimonials";
import CertificatesCarousel from "@/components/CertificatesCarousel";
import { motion } from "framer-motion";
import { GitCommitHorizontal } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-black overflow-x-hidden">
      <Hero />
      <About />


      {/* My Journey Section */}
      <section id="journey" className="py-16 sm:py-20 bg-transparent relative overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded border border-primary/30 bg-primary/10 font-mono text-[11px] font-bold tracking-widest text-primary uppercase">
              <GitCommitHorizontal size={12} />
              // MODULE_02 :: EXECUTION_HISTORY
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white"
            >
              My <span className="text-[var(--primary)] font-mono">Journey</span>
            </motion.h2>
            <div className="h-1 w-24 bg-[var(--primary)] mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-16">
            <Education />
            <Experience />
          </div>
        </div>
      </section>

      <Skills />
      <CertificatesCarousel />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
