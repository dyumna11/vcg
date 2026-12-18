'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, ArrowRight, FileText, Award } from 'lucide-react';
import { Github, Linkedin } from '@/components/SocialIcons';
import { resumeConfig } from '@/config/resume';

export default function Hero() {
  const [showResumeDropdown, setShowResumeDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowResumeDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      window.scrollTo({
        top: element.getBoundingClientRect().top + window.scrollY - offset,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="min-h-[88vh] relative flex flex-col justify-center pt-28 pb-16 overflow-hidden bg-gradient-to-b from-indigo-50/90 via-sky-50/40 to-[#F8FAFC] dark:from-indigo-950/35 dark:via-[#090D16] dark:to-[#090D16] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full z-10">
        {/* Left Side: Editorial Typography & Copy */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2.5 mb-3"
          >
            <span className="font-serif text-xl sm:text-2xl text-[#4F46E5] dark:text-indigo-400 font-semibold tracking-tight">
              Hi, I&apos;m Dyumna Negi.
            </span>
          </motion.div>

          {/* Large, Elegant Serif Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-serif font-extrabold tracking-tight text-[#0F172A] dark:text-white mb-5 leading-[1.12]"
          >
            I build things that{' '}
            <span className="font-semibold bg-gradient-to-r from-[#4F46E5] to-[#0284C7] dark:from-indigo-400 dark:to-sky-400 bg-clip-text text-transparent relative inline-block">
              solve real problems.
              <span className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-[#4F46E5]/40 to-[#0EA5E9]/40 dark:from-indigo-400/50 dark:to-sky-400/50 rounded-full" />
            </span>
          </motion.h1>

          {/* Introduction Copy */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mb-4 font-normal font-sans"
          >
            I build scalable software, backend systems, and modern web applications with a strong focus on performance, clean architecture, and exceptional user experiences. I enjoy solving complex engineering problems and turning ideas into production-ready products.
          </motion.p>

          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="flex flex-wrap items-center gap-3 mb-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/70 text-xs font-sans font-semibold text-emerald-700 dark:text-emerald-300 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>Open to Software Engineering Internships</span>
            </div>
            <span className="font-mono text-xs text-slate-600 dark:text-slate-400 font-medium tracking-wide">
              IIIT Jabalpur &apos;28 · B.Tech ECE · 1000+ DSA
            </span>
          </motion.div>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center gap-3.5 mb-9"
          >
            <button
              onClick={() => scrollToSection('projects')}
              className="group flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-semibold shadow-[0_6px_20px_rgba(79,70,229,0.28)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer font-sans"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 text-indigo-100" />
            </button>

            {/* Resume Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setShowResumeDropdown(!showResumeDropdown)}
                className="group flex items-center gap-2 px-5 py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-indigo-300 dark:hover:border-indigo-500 text-[#0F172A] dark:text-white text-sm font-semibold shadow-xs hover:-translate-y-0.5 transition-all duration-200 cursor-pointer font-sans"
              >
                <FileText className="h-4 w-4 text-[#4F46E5] dark:text-indigo-400 transition-transform duration-200 group-hover:rotate-6" />
                <span>Résumé</span>
              </button>

              <AnimatePresence>
                {showResumeDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 mt-2 w-48 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-2 shadow-xl z-50 flex flex-col gap-1"
                  >
                    <a
                      href={resumeConfig.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setShowResumeDropdown(false)}
                      className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[#0F172A] dark:text-slate-100 hover:bg-indigo-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
                    >
                      <FileText className="h-3.5 w-3.5 text-[#4F46E5] dark:text-indigo-400" />
                      <span>View Résumé</span>
                    </a>
                    <a
                      href={resumeConfig.resumeUrl}
                      download={resumeConfig.downloadFilename}
                      onClick={() => setShowResumeDropdown(false)}
                      className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[#0F172A] dark:text-slate-100 hover:bg-indigo-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
                    >
                      <FileText className="h-3.5 w-3.5 text-[#4F46E5] dark:text-indigo-400" />
                      <span>Download PDF</span>
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={() => scrollToSection('contact')}
              className="px-5 py-3.5 rounded-xl text-sm font-semibold text-[#4F46E5] dark:text-indigo-400 hover:text-[#4338CA] dark:hover:text-indigo-300 hover:bg-indigo-50/70 dark:hover:bg-indigo-950/50 transition-colors cursor-pointer font-sans"
            >
              Get in Touch ↗
            </button>
          </motion.div>

          {/* Social Icons Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex items-center gap-4 text-slate-600 dark:text-slate-400"
          >
            <a
              href="https://github.com/dyumna11"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="hover:text-[#0F172A] dark:hover:text-white hover:scale-110 transition-all p-1.5 rounded-lg hover:bg-indigo-50 dark:hover:bg-slate-800"
            >
              <Github className="h-4.5 w-4.5" />
            </a>
            <a
              href="https://linkedin.com/in/dyumna-negi"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="hover:text-[#0284C7] dark:hover:text-sky-400 hover:scale-110 transition-all p-1.5 rounded-lg hover:bg-sky-50 dark:hover:bg-slate-800"
            >
              <Linkedin className="h-4.5 w-4.5" />
            </a>
            <a
              href="https://leetcode.com/u/DyuNgi//"
              target="_blank"
              rel="noreferrer"
              aria-label="LeetCode Profile"
              className="hover:text-[#0F172A] dark:hover:text-white transition-all flex items-center gap-1.5 text-xs font-mono p-1.5 rounded-lg hover:bg-amber-50 dark:hover:bg-slate-800"
            >
              <Award className="h-4 w-4 text-amber-500 dark:text-amber-400" />
              <span className="font-bold">LeetCode 1766</span>
            </a>
            <a
              href="mailto:dyumna.negi1@gmail.com"
              aria-label="Email Dyumna"
              className="hover:text-[#4F46E5] dark:hover:text-indigo-400 hover:scale-110 transition-all p-1.5 rounded-lg hover:bg-indigo-50 dark:hover:bg-slate-800"
            >
              <Mail className="h-4.5 w-4.5" />
            </a>
          </motion.div>
        </div>

        {/* Right Side: Clean Layered Product Showcase */}
        <div className="lg:col-span-5 relative flex justify-center items-center select-none py-4">
          <div className="relative w-full max-w-md space-y-5">
            {/* Secondary Project Card: Myntra Resell */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="ml-auto w-[88%] rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-[0_10px_30px_rgba(15,23,42,0.08)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.45)] overflow-hidden"
            >
              <div className="px-3.5 py-2 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0F172A] dark:text-white">
                  Myntra Resell
                </span>
                <span className="font-mono text-[9px] font-semibold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800/70 px-2 py-0.5 rounded">
                  Top 100 · HackerRamp
                </span>
              </div>
              <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src="/images/projects/myntra-resell.png"
                  alt="Myntra Resell UI"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="px-3.5 py-2.5 flex items-center justify-between bg-white dark:bg-slate-900">
                <span className="font-sans text-xs font-semibold text-[#0F172A] dark:text-slate-100">
                  Snap-to-Catalog AI · Circular Fashion
                </span>
              </div>
            </motion.div>

            {/* Primary Featured Project Card: ClearHire */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="w-[94%] rounded-2xl bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-500/35 shadow-[0_16px_40px_rgba(79,70,229,0.12)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.55)] overflow-hidden"
            >
              <div className="px-4 py-2.5 border-b border-indigo-100 dark:border-slate-800 bg-indigo-50/70 dark:bg-indigo-950/40 flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#4F46E5] dark:text-indigo-400">
                  ClearHire v1.0
                </span>
                <span className="font-mono text-[9px] text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                  FastAPI · React · PostgreSQL
                </span>
              </div>
              <div className="aspect-video w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src="/images/projects/clearhire.png"
                  alt="ClearHire Platform Preview"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="px-4 py-3 bg-white dark:bg-slate-900">
                <span className="font-serif text-sm sm:text-base font-bold text-[#0F172A] dark:text-white tracking-tight block">
                  Candidate Evaluation &amp; Transparency Engine
                </span>
                <span className="font-sans text-xs text-slate-500 dark:text-slate-400 block mt-0.5">
                  Explainable candidate reports with role-based access control
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
