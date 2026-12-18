'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, GraduationCap, User } from 'lucide-react';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="about"
      className="py-24 relative overflow-hidden bg-slate-100/70 dark:bg-slate-900/40 text-[#0F172A] dark:text-slate-100 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 text-xs font-mono font-bold text-[#4F46E5] dark:text-indigo-400 uppercase tracking-widest mb-2"
          >
            <User className="h-3.5 w-3.5 text-[#4F46E5] dark:text-indigo-400" />
            <span className="tracking-widest">About</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-extrabold text-[#0F172A] dark:text-white tracking-tight"
          >
            Background &amp; Education
          </motion.h2>
          <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2 max-w-2xl">
            Systems engineering, algorithmic problem solving, and full-stack development.
          </p>
        </div>

        {/* Layout Grid */}
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Profile Summary Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 flex justify-center lg:justify-start"
          >
            <div className="w-full max-w-sm p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-[0_8px_28px_rgba(15,23,42,0.06)] dark:shadow-[0_8px_28px_rgba(0,0,0,0.45)]">
              <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-gradient-to-br from-indigo-600 via-blue-600 to-sky-500 flex flex-col items-center justify-center p-6 text-center text-white group">
                <div className="relative z-10 space-y-4">
                  <div className="w-20 h-20 rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center mx-auto text-white shadow-md group-hover:scale-105 transition-transform duration-300">
                    <Code2 className="h-9 w-9 text-white" />
                  </div>
                  <div>
                    <h4 className="font-serif font-extrabold text-2xl text-white tracking-tight">
                      Dyumna Negi
                    </h4>
                    <p className="font-mono text-xs text-indigo-100 uppercase tracking-wider mt-1 font-semibold">
                      Software &amp; AI/ML Engineer
                    </p>
                    <p className="font-sans text-xs font-medium text-white/90 mt-1.5">
                      IIIT Jabalpur &apos;28 · B.Tech ECE
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                <span>Jabalpur / Dehradun</span>
                <span className="text-[#4F46E5] dark:text-indigo-400 font-semibold">CGPA 8.6 / 10</span>
              </div>
            </div>
          </motion.div>

          {/* Biography Text, Education & Building Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-8 space-y-8"
          >
            {/* Biography */}
            <div className="p-6 md:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-[0_6px_20px_rgba(15,23,42,0.04)] dark:shadow-[0_6px_20px_rgba(0,0,0,0.4)]">
              <p className="text-base md:text-lg leading-relaxed text-slate-700 dark:text-slate-300 font-sans">
                I&apos;m a <strong className="text-[#0F172A] dark:text-white font-serif font-bold text-lg md:text-xl">Software Engineering student</strong> passionate about building scalable applications, backend systems, and developer-focused products. I enjoy solving complex algorithmic problems and turning ideas into reliable, production-ready software.
              </p>
            </div>

            {/* Education Block */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-mono font-bold text-[#0F172A] dark:text-white uppercase tracking-wider flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-[#4F46E5] dark:text-indigo-400" />
                  <span>Education</span>
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* IIIT Jabalpur */}
                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-[0_4px_16px_rgba(15,23,42,0.04)] hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-all">
                  <div className="flex justify-between items-start mb-2.5">
                    <span className="text-[10px] font-mono text-[#4F46E5] dark:text-indigo-300 font-bold uppercase tracking-wider bg-indigo-50 dark:bg-indigo-950/70 px-2.5 py-0.5 rounded border border-indigo-200 dark:border-indigo-800/60">
                      Aug. 2024 - May 2028
                    </span>
                  </div>
                  <h4 className="text-lg font-serif font-extrabold text-[#0F172A] dark:text-white tracking-tight">
                    IIIT Jabalpur
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-sans">
                    B.Tech Electronics &amp; Communication Engineering
                  </p>
                  <p className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300 mt-2.5 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded w-fit border border-emerald-200 dark:border-emerald-800/60">
                    CGPA: 8.6 / 10
                  </p>
                </div>

                {/* St. Joseph's Academy */}
                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-[0_4px_16px_rgba(15,23,42,0.04)] hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-all">
                  <div className="flex justify-between items-start mb-2.5">
                    <span className="text-[10px] font-mono text-[#4F46E5] dark:text-indigo-300 font-bold uppercase tracking-wider bg-indigo-50 dark:bg-indigo-950/70 px-2.5 py-0.5 rounded border border-indigo-200 dark:border-indigo-800/60">
                      Aug. 2021 - May 2024
                    </span>
                  </div>
                  <h4 className="text-lg font-serif font-extrabold text-[#0F172A] dark:text-white tracking-tight">
                    St. Joseph&apos;s Academy
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-sans">
                    High School (ISC - 94.75%, Top 3% of batch)
                  </p>
                  <p className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300 mt-2.5 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded w-fit border border-emerald-200 dark:border-emerald-800/60">
                    ICSE - 98.8% (City Rank 11, School 3rd)
                  </p>
                </div>
              </div>
            </div>

            {/* What I Build Section */}
            <div className="space-y-4 pt-2">
              <h3 className="text-sm font-mono font-bold text-[#0F172A] dark:text-white uppercase tracking-wider">
                Core Focus Areas
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs flex items-start gap-4 hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-all">
                  <span className="text-2xl font-serif font-extrabold text-[#4F46E5] dark:text-indigo-400 select-none">
                    01
                  </span>
                  <div>
                    <h4 className="text-base font-serif font-bold text-[#0F172A] dark:text-white tracking-tight">
                      Full-Stack Applications
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-1">
                      React • Node.js • FastAPI • PostgreSQL
                    </p>
                  </div>
                </div>
                <div className="p-4.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs flex items-start gap-4 hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-all">
                  <span className="text-2xl font-serif font-extrabold text-[#4F46E5] dark:text-indigo-400 select-none">
                    02
                  </span>
                  <div>
                    <h4 className="text-base font-serif font-bold text-[#0F172A] dark:text-white tracking-tight">
                      Backend Systems
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-1">
                      REST APIs • Authentication • Databases
                    </p>
                  </div>
                </div>
                <div className="p-4.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs flex items-start gap-4 hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-all">
                  <span className="text-2xl font-serif font-extrabold text-[#4F46E5] dark:text-indigo-400 select-none">
                    03
                  </span>
                  <div>
                    <h4 className="text-base font-serif font-bold text-[#0F172A] dark:text-white tracking-tight">
                      Intelligent Products
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-1">
                      AI Integration • NLP • Computer Vision
                    </p>
                  </div>
                </div>
                <div className="p-4.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs flex items-start gap-4 hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-all">
                  <span className="text-2xl font-serif font-extrabold text-[#4F46E5] dark:text-indigo-400 select-none">
                    04
                  </span>
                  <div>
                    <h4 className="text-base font-serif font-bold text-[#0F172A] dark:text-white tracking-tight">
                      Problem Solving
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-1">
                      1000+ DSA Problems • Competitive Programming
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
