'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Code, GitMerge, ExternalLink, Activity } from 'lucide-react';
import { Github } from '@/components/SocialIcons';

interface CountUpProps {
  end: number;
  duration?: number;
}

function AnimatedCounter({ end, duration = 1 }: CountUpProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const totalFrames = 60 * duration;
    let frame = 0;

    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const val = Math.floor(end * (progress * (2 - progress)));
      if (frame >= totalFrames) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(val);
      }
    }, 1000 / 60);

    return () => clearInterval(timer);
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function CodingProfiles() {
  const [stats, setStats] = useState({
    leetcode: { easy: 120, medium: 288, hard: 51, rating: 1766, solved: 1000 },
    github: { commits: 500, repos: 28 },
    codeforces: { rating: 1108, rank: 'Newbie', solved: 250 },
    codechef: { rating: 1490, stars: 2, rank: 'Top 15%', solved: 250 }
  });

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch('/api/coding-stats');
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch (err) {
        console.error('Failed to fetch coding stats:', err);
      }
    }
    fetchStats();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section id="profiles" className="py-24 relative overflow-hidden bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="mb-16 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 text-xs font-mono font-bold text-[#4F46E5] uppercase tracking-widest mb-2"
            >
              <Activity className="h-3.5 w-3.5 text-[#4F46E5]" />
              <span className="tracking-widest">Competitive Programming &amp; Activity</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl font-serif font-extrabold text-[#0F172A] tracking-tight"
            >
              Coding Profiles & Contests
            </motion.h2>
            <p className="font-sans text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
              Verified algorithmic platforms, contest ratings, and commit activity.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white border border-indigo-200 text-[#0F172A] w-fit shadow-xs"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs md:text-sm font-bold tracking-wide font-mono">
              <AnimatedCounter end={stats.leetcode.solved + stats.codeforces.solved + stats.codechef.solved} />+ DSA Problems Solved
            </span>
          </motion.div>
        </div>

        {/* Profiles Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {/* LeetCode Widget */}
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="relative rounded-2xl p-6 sm:p-7 bg-white border border-slate-200 shadow-[0_8px_28px_rgba(15,23,42,0.05)] hover:border-amber-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-600">
                    <Code className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-serif font-bold text-[#0F172A] tracking-tight">LeetCode</h3>
                    <p className="text-[10px] text-slate-500 font-mono">@dyumna11</p>
                  </div>
                </div>
                <a
                  href="https://leetcode.com/u/DyuNgi/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LeetCode Profile"
                  className="p-2 rounded-lg bg-slate-50 text-slate-600 hover:bg-indigo-50 hover:text-[#4F46E5] border border-slate-200 transition-all"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              {/* Progress Representation */}
              <div className="grid grid-cols-3 gap-3.5 mb-6 text-center">
                <div className="bg-emerald-50/60 border border-emerald-200 p-3.5 rounded-xl">
                  <div className="text-xl font-bold text-emerald-600 font-mono">
                    <AnimatedCounter end={stats.leetcode.easy} />
                  </div>
                  <div className="text-[9px] uppercase tracking-wider text-slate-500 font-mono font-bold mt-1">Easy</div>
                </div>
                <div className="bg-amber-50/60 border border-amber-200 p-3.5 rounded-xl">
                  <div className="text-xl font-bold text-amber-600 font-mono">
                    <AnimatedCounter end={stats.leetcode.medium} />
                  </div>
                  <div className="text-[9px] uppercase tracking-wider text-slate-500 font-mono font-bold mt-1">Medium</div>
                </div>
                <div className="bg-rose-50/60 border border-rose-200 p-3.5 rounded-xl">
                  <div className="text-xl font-bold text-rose-600 font-mono">
                    <AnimatedCounter end={stats.leetcode.hard} />
                  </div>
                  <div className="text-[9px] uppercase tracking-wider text-slate-500 font-mono font-bold mt-1">Hard</div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500 font-mono border-t border-slate-100 pt-4">
              <span>Rating: <strong className="text-[#0F172A] font-bold">{stats.leetcode.rating}</strong></span>
              <span>Solved: <strong className="text-[#0F172A] font-bold">{stats.leetcode.solved} Problems</strong></span>
            </div>
          </motion.div>

          {/* GitHub Widget */}
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="relative rounded-2xl p-6 sm:p-7 bg-white border border-slate-200 shadow-[0_8px_28px_rgba(15,23,42,0.05)] hover:border-indigo-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-100 border border-slate-200 text-[#0F172A]">
                    <Github className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-serif font-bold text-[#0F172A] tracking-tight">GitHub</h3>
                    <p className="text-[10px] text-slate-500 font-mono">@dyumna11</p>
                  </div>
                </div>
                <a
                  href="https://github.com/dyumna11"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2 rounded-lg bg-slate-50 text-slate-600 hover:bg-indigo-50 hover:text-[#4F46E5] border border-slate-200 transition-all"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              {/* GitHub Contribution Heatmap */}
              <div className="mb-6 flex gap-1 justify-between overflow-x-auto py-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                {Array.from({ length: 24 }).map((_, colIdx) => (
                  <div key={colIdx} className="flex flex-col gap-1.5 flex-shrink-0">
                    {Array.from({ length: 4 }).map((_, rowIdx) => {
                      const intensities = [
                        'bg-slate-100 border-slate-200',
                        'bg-emerald-200 border-emerald-300',
                        'bg-emerald-400 border-emerald-500',
                        'bg-emerald-600 border-emerald-700'
                      ];
                      const val = (colIdx * 31 + rowIdx * 17) % 7;
                      const intensity = val === 0 ? intensities[3] : val < 3 ? intensities[2] : val < 5 ? intensities[1] : intensities[0];
                      return (
                        <div
                          key={rowIdx}
                          className={`w-3.5 h-3.5 rounded-[3px] border ${intensity} transition-colors`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500 font-mono border-t border-slate-100 pt-4">
              <span>Contributions (1y): <strong className="text-[#0F172A] font-bold"><AnimatedCounter end={stats.github.commits} /></strong></span>
              <span>Repositories: <strong className="text-[#0F172A] font-bold"><AnimatedCounter end={stats.github.repos} /></strong></span>
            </div>
          </motion.div>

          {/* Codeforces Widget */}
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="relative rounded-2xl p-6 sm:p-7 bg-white border border-slate-200 shadow-[0_8px_28px_rgba(15,23,42,0.05)] hover:border-indigo-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-200 text-[#4F46E5]">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-serif font-bold text-[#0F172A] tracking-tight">Codeforces</h3>
                    <p className="text-[10px] text-slate-500 font-mono">@dyumna11</p>
                  </div>
                </div>
                <a
                  href="https://codeforces.com/profile/dyumna11"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Codeforces Profile"
                  className="p-2 rounded-lg bg-slate-50 text-slate-600 hover:bg-indigo-50 hover:text-[#4F46E5] border border-slate-200 transition-all"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              {/* Sparkline curve */}
              <div className="h-16 flex items-end mb-6 border-b border-slate-200 relative bg-indigo-50/40 rounded-t-lg p-2">
                <svg className="w-full h-full text-[#4F46E5]" viewBox="0 0 200 60">
                  <path
                    d="M 0,55 L 20,52 L 40,40 L 60,45 L 80,30 L 100,35 L 120,20 L 140,28 L 160,15 L 180,22 L 200,10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="200" cy="10" r="4" className="fill-sky-400 stroke-[#4F46E5] stroke-2 animate-ping" />
                  <circle cx="200" cy="10" r="3" className="fill-[#4F46E5] stroke-white stroke-2" />
                </svg>
                <div className="absolute top-2 right-2 text-[8px] font-bold text-white bg-[#4F46E5] px-1.5 py-0.5 rounded uppercase font-mono">
                  Rating Up
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500 font-mono border-t border-slate-100 pt-4">
              <span>Rating: <strong className="text-[#0F172A] font-bold">{stats.codeforces.rating} ({stats.codeforces.rank})</strong></span>
              <span>Solved: <strong className="text-[#0F172A] font-bold"><AnimatedCounter end={stats.codeforces.solved} />+</strong></span>
            </div>
          </motion.div>

          {/* CodeChef Widget */}
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="relative rounded-2xl p-6 sm:p-7 bg-white border border-slate-200 shadow-[0_8px_28px_rgba(15,23,42,0.05)] hover:border-sky-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-sky-50 border border-sky-200 text-[#0284C7]">
                    <GitMerge className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-serif font-bold text-[#0F172A] tracking-tight">CodeChef</h3>
                    <p className="text-[10px] text-slate-500 font-mono">@dyumna11</p>
                  </div>
                </div>
                <a
                  href="https://www.codechef.com/users/dyumna11"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="CodeChef Profile"
                  className="p-2 rounded-lg bg-slate-50 text-slate-600 hover:bg-indigo-50 hover:text-[#4F46E5] border border-slate-200 transition-all"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              {/* Star Display */}
              <div className="flex items-center justify-center gap-2.5 mb-6 py-2 bg-slate-50 rounded-xl p-3 border border-slate-200">
                {Array.from({ length: stats.codechef.stars }).map((_, idx) => (
                  <motion.div
                    key={`yellow-${idx}`}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1 * idx, type: 'spring' }}
                    className="w-10 h-10 rounded-full border border-amber-300 bg-amber-100 flex items-center justify-center text-amber-500 font-bold text-lg shadow-2xs"
                  >
                    ★
                  </motion.div>
                ))}
                {Array.from({ length: Math.max(0, 5 - stats.codechef.stars) }).map((_, idx) => (
                  <div
                    key={`gray-${idx}`}
                    className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-300 font-bold text-lg"
                  >
                    ★
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500 font-mono border-t border-slate-100 pt-4">
              <span>Rating: <strong className="text-[#0F172A] font-bold">{stats.codechef.rating} ({stats.codechef.stars} Star)</strong></span>
              <span>Solved: <strong className="text-[#0F172A] font-bold"><AnimatedCounter end={stats.codechef.solved} />+</strong></span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
