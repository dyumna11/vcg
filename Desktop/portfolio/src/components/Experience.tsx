'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GitPullRequest, Code, Users, Brain, FileText, Calendar, Briefcase } from 'lucide-react';

interface ExperienceItem {
  role: string;
  organization: string;
  duration: string;
  icon: React.ComponentType<any>;
  description: string[];
  skills: string[];
}

export default function Experience() {
  const experiences: ExperienceItem[] = [
    {
      role: 'Software Developer',
      organization: 'Myntra HackerRamp 2026',
      duration: 'Jul. 2026 –',
      icon: Code,
      description: [
        'Implemented core backend and frontend features for an AI-powered circular fashion marketplace, including one-click resale listings through automated retrieval of purchase history and product metadata.',
        'Developed components of a multi-stage AI product verification pipeline using catalog matching, OCR, and color validation, integrating backend APIs to support automated verification.'
      ],
      skills: ['React', 'TypeScript', 'FastAPI', 'Supabase', 'YOLOv8', 'DINOv2', 'OpenCV', 'EasyOCR'],
    },
    {
      role: 'Software Developer',
      organization: 'Flipkart GridLock Hackathon',
      duration: 'Jun. 2026',
      icon: Code,
      description: [
        'Engineered an AI-driven parking intelligence and predictive analytics platform, processing 25K+ parking violation records using Python and Pandas.',
        'Developed a LightGBM-based machine learning pipeline for hotspot prediction, achieving 83% accuracy, and implemented graph-based congestion analysis using NetworkX for data-driven parking enforcement.'
      ],
      skills: ['Python', 'Pandas', 'LightGBM', 'NetworkX', 'Machine Learning'],
    },
    {
      role: 'Research Co-Author',
      organization: 'VCG Signal Compression',
      duration: 'Under Review',
      icon: FileText,
      description: [
        'Co-authored a research manuscript on VCG signal compression using low-rank matrix completion and Singular Value Thresholding (SVT).',
        'Implemented Python pipelines for R-peak detection, heartbeat normalization, and signal reconstruction.'
      ],
      skills: ['Python', 'Signal Processing', 'Matrix Completion', 'SVT'],
    },
    {
      role: 'Open Source Contributor',
      organization: 'GSSoC',
      duration: 'Oct. 2024 - Present',
      icon: GitPullRequest,
      description: [
        'Contributed code enhancements and bug fixes to open-source projects through Git-based workflows, pull requests, and code reviews.'
      ],
      skills: ['Git', 'GitHub', 'Open Source', 'Code Review'],
    },
    {
      role: 'Mentee',
      organization: 'LinkedIn CoachIn Program',
      duration: 'Sep. 2024 - Present',
      icon: Users,
      description: [
        'Participated in a structured mentorship program focused on software development, problem solving, and professional growth.'
      ],
      skills: ['C++', 'Data Structures', 'Algorithms', 'Problem Solving'],
    },
    {
      role: 'Hackathon Participant',
      organization: 'LinkedIn CoachIn Hackathon — Synclogue',
      duration: '2026',
      icon: Brain,
      description: [
        'Developed Synclogue, an AI-powered solution focused on burnout prediction and workplace well-being.'
      ],
      skills: ['Python', 'Machine Learning', 'Data Analysis'],
    },
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-[#F8FAFC] dark:bg-[#090D16] transition-colors duration-200">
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
            <Briefcase className="h-3.5 w-3.5 text-[#4F46E5] dark:text-indigo-400" />
            <span className="tracking-widest">Work, Hackathons &amp; Research</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-extrabold text-[#0F172A] dark:text-white tracking-tight"
          >
            Experience
          </motion.h2>
          <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2 max-w-2xl">
            Applied software development, research publications, and open-source contributions.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative border-l-2 border-indigo-200 dark:border-indigo-900/60 ml-4 md:ml-10 pl-8 md:pl-14 space-y-10">
          {experiences.map((exp, index) => {
            const Icon = exp.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                className="relative"
              >
                {/* Timeline node */}
                <span className="absolute -left-[53px] md:-left-[77px] top-2 flex items-center justify-center w-11 h-11 rounded-full border border-indigo-200 dark:border-indigo-800 bg-white dark:bg-slate-900 text-[#4F46E5] dark:text-indigo-400 shadow-sm group hover:border-[#4F46E5] transition-all duration-300">
                  <Icon className="h-5 w-5" />
                </span>

                {/* Experience Card */}
                <div className="relative rounded-2xl p-6 md:p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-[0_8px_28px_rgba(15,23,42,0.05)] dark:shadow-[0_8px_28px_rgba(0,0,0,0.4)] group hover:border-indigo-300 dark:hover:border-indigo-500/50 hover:shadow-[0_14px_36px_rgba(79,70,229,0.09)] transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-xl md:text-2xl font-serif font-bold text-[#0F172A] dark:text-white tracking-tight group-hover:text-[#4F46E5] dark:group-hover:text-indigo-400 transition-colors">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-semibold text-slate-600 dark:text-slate-400 font-sans mt-0.5">
                        {exp.organization}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-mono text-[#4F46E5] dark:text-indigo-300 font-semibold md:text-right bg-indigo-50 dark:bg-indigo-950/70 px-2.5 py-1 rounded border border-indigo-200 dark:border-indigo-800/60 w-fit">
                      <Calendar className="h-3 w-3 text-[#4F46E5] dark:text-indigo-400" />
                      <span>{exp.duration}</span>
                    </div>
                  </div>

                  {/* Bullet points */}
                  <ul className="space-y-2.5 text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6 font-sans font-normal">
                    {exp.description.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#4F46E5] dark:bg-indigo-400 mt-2 flex-shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-md text-[10px] font-mono font-medium text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
