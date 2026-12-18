'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Code2, GitMerge, GraduationCap, Trophy, Shield, Brain, Sparkles, Star } from 'lucide-react';
import { Linkedin } from '@/components/SocialIcons';

interface Achievement {
  title: string;
  sub: string;
  desc: string;
  icon: React.ComponentType<any>;
  badgeText?: string;
  highlight?: boolean;
}

export default function Achievements() {
  const achievements: Achievement[] = [
    {
      title: '1000+ DSA Problems Solved',
      sub: 'Problem Solving Expert',
      desc: 'Solved over 1000 algorithmic puzzles across LeetCode (Rating: 1766), Codeforces, and CodeChef (2-Star), establishing strong data structures and logic foundation.',
      icon: Code2,
      badgeText: 'RATING 1766',
      highlight: true,
    },
    {
      title: 'Myntra WeForShe HackerRamp',
      sub: 'Top 100 Teams (56,000+ Participants)',
      desc: 'Selected among the Top 100 teams out of 56,000+ participants by developing an AI-powered circular fashion marketplace.',
      icon: Trophy,
      badgeText: 'TOP 100 TEAMS',
      highlight: true,
    },
    {
      title: 'Flipkart GridLock Round 2',
      sub: 'Hackathon Finalist (Top 17%)',
      desc: 'Advanced to Round 2 of Flipkart GridLock (top 17% of 10,000+ teams) by developing a machine learning-based traffic prediction model.',
      icon: Shield,
      badgeText: 'TOP 17% OF 10K+',
      highlight: true,
    },
    {
      title: 'Amazon ML Summer School',
      sub: 'Round 2 Shortlist (Top 23%)',
      desc: 'Shortlisted for Round 2 of Amazon ML Summer School 2026, placing in the top 23% of applicants.',
      icon: Sparkles,
      badgeText: 'TOP 23% APPLICANTS',
      highlight: true,
    },
    {
      title: 'Synclogue',
      sub: 'LinkedIn CoachIn Hackathon',
      desc: 'Developed an AI-powered burnout prediction solution as part of the LinkedIn CoachIn Hackathon.',
      icon: Brain,
      badgeText: 'AI WELL-BEING',
    },
    {
      title: 'CodeRumble 3.0',
      sub: 'Top 25 Contestant',
      desc: 'Secured a Top 25 finish in an ICPC-style competitive programming contest with 250 participants.',
      icon: Code2,
      badgeText: 'ICPC STYLE',
    },
    {
      title: 'LinkedIn CoachIn Program',
      sub: 'Selected Mentee (21,000+ Applicants)',
      desc: 'Selected as a mentee from 21,000+ applicants for the LinkedIn CoachIn Program.',
      icon: Linkedin,
      badgeText: 'SELECTED MENTEE',
    },
    {
      title: 'GSSoC Contributor',
      sub: 'Open Source Collaborator',
      desc: 'Contributed code enhancements and bug fixes to open-source repositories collaborating via Git workflows, pull requests, and code reviews.',
      icon: GitMerge,
      badgeText: 'OPEN SOURCE',
    },
    {
      title: 'ICSE Board Examination',
      sub: '98.8% • City Rank 11',
      desc: 'Scored 98.8% in ICSE, securing City Rank 11 and 3rd School Topper.',
      icon: GraduationCap,
      badgeText: 'CITY RANK 11 · 98.8%',
    },
    {
      title: 'ISC Board Examination',
      sub: '94.75% • Top 3%',
      desc: 'Scored 94.75% in ISC, ranking among the top 3% of the batch.',
      icon: GraduationCap,
      badgeText: 'TOP 3% · 94.75%',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 90,
        damping: 15,
      },
    },
  };

  return (
    <section id="achievements" className="py-24 relative overflow-hidden bg-slate-100/70 dark:bg-slate-900/40 transition-colors duration-200">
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
            <Star className="h-3.5 w-3.5 fill-[#4F46E5] text-[#4F46E5] dark:fill-indigo-400 dark:text-indigo-400" />
            <span className="tracking-widest">Recognition &amp; Honors</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-extrabold text-[#0F172A] dark:text-white tracking-tight"
          >
            Achievements &amp; Milestones
          </motion.h2>
          <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2 max-w-2xl">
            Verified competition rankings, fellowships, and academic honors.
          </p>
        </div>

        {/* Achievements Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        >
          {achievements.map((ach) => {
            const Icon = ach.icon;
            return (
              <motion.div
                key={ach.title}
                variants={cardVariants}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`relative rounded-2xl p-6 sm:p-7 flex flex-col justify-between border transition-all duration-300 group select-none ${
                  ach.highlight
                    ? 'bg-white dark:bg-slate-900 border-indigo-200 dark:border-indigo-500/40 shadow-[0_8px_28px_rgba(79,70,229,0.08)] dark:shadow-[0_8px_28px_rgba(0,0,0,0.4)] hover:border-indigo-400 dark:hover:border-indigo-400 hover:shadow-[0_14px_36px_rgba(79,70,229,0.14)] ring-1 ring-indigo-100 dark:ring-indigo-500/20'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-[0_6px_20px_rgba(15,23,42,0.04)] dark:shadow-[0_6px_20px_rgba(0,0,0,0.35)] hover:border-indigo-300 dark:hover:border-indigo-500/50 hover:shadow-[0_12px_32px_rgba(15,23,42,0.08)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`p-2.5 rounded-xl border shadow-xs group-hover:scale-105 transition-transform duration-300 ${
                        ach.highlight
                          ? 'bg-indigo-50 dark:bg-indigo-950/70 border-indigo-200 dark:border-indigo-800/60 text-[#4F46E5] dark:text-indigo-400'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-slate-200'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    {ach.badgeText && (
                      <span
                        className={`font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded border ${
                          ach.highlight
                            ? 'text-[#4F46E5] dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/70 border-indigo-200 dark:border-indigo-800/60'
                            : 'text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {ach.badgeText}
                      </span>
                    )}
                  </div>

                  {/* Subtitle / Rank label */}
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 block">
                    {ach.sub}
                  </span>

                  {/* Title in Serif */}
                  <h3 className="text-xl font-serif font-bold text-[#0F172A] dark:text-white tracking-tight mb-3 group-hover:text-[#4F46E5] dark:group-hover:text-indigo-400 transition-colors leading-snug">
                    {ach.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-[13px] leading-relaxed font-sans font-normal">
                    {ach.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
