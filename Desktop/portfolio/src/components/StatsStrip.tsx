'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, BookOpen, FolderGit2, Award, Users } from 'lucide-react';

interface StatProps {
  label: string;
  value: number;
  suffix: string;
  isStringVal?: string;
  icon: React.ComponentType<any>;
  delay: number;
}

function StatItem({ label, value, suffix, isStringVal, icon: Icon, delay }: StatProps) {
  const [currentVal, setCurrentVal] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView || isStringVal) return;

    let start = 0;
    const end = value;
    if (start === end) {
      setCurrentVal(end);
      return;
    }

    const duration = 1.2;
    const totalFrames = 60 * duration;
    let frame = 0;

    const counter = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const current = Math.floor(end * (progress * (2 - progress)));

      if (frame >= totalFrames) {
        setCurrentVal(end);
        clearInterval(counter);
      } else {
        setCurrentVal(current);
      }
    }, 1000 / 60);

    return () => clearInterval(counter);
  }, [isInView, value, isStringVal]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 15 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="flex items-center gap-3.5 py-4 px-5 border-b sm:border-b-0 sm:border-r last:border-r-0 border-slate-200 dark:border-slate-800 md:justify-center relative group"
    >
      <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-100 dark:border-indigo-800/60 text-[#4F46E5] dark:text-indigo-400 group-hover:bg-[#4F46E5] group-hover:text-white transition-colors shadow-2xs">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="text-xl md:text-2xl font-serif font-bold text-[#0F172A] dark:text-white tracking-tight flex items-baseline gap-0.5">
          {isStringVal ? (
            <span>{isStringVal}</span>
          ) : (
            <>
              <span className="font-mono">{currentVal === 0 && value > 0 ? '0' : currentVal}</span>
              <span className="text-[#4F46E5] dark:text-indigo-400 font-serif font-bold text-lg">{suffix}</span>
            </>
          )}
        </div>
        <div className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider mt-0.5 font-mono">
          {label}
        </div>
      </div>
    </motion.div>
  );
}

export default function StatsStrip() {
  const stats = [
    { label: 'DSA Solved', value: 1000, suffix: '+', icon: Code2, delay: 0.1 },
    { label: 'CGPA', value: 8, suffix: '.6', icon: BookOpen, delay: 0.2 },
    { label: 'Projects Built', value: 15, suffix: '+', icon: FolderGit2, delay: 0.3 },
    { label: 'Myntra HackerRamp', value: 0, suffix: '', isStringVal: 'Top 100', icon: Award, delay: 0.4 },
    { label: 'Open Source', value: 0, suffix: '', isStringVal: 'Contributor', icon: Users, delay: 0.5 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 w-full -mt-2 mb-14 relative z-20">
      <div className="relative">
        {/* Metrics strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-0 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-[0_10px_30px_rgba(15,23,42,0.06)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.45)] overflow-hidden bg-white/95 dark:bg-slate-900/90 backdrop-blur-md">
          {stats.map((stat, idx) => (
            <StatItem key={idx} {...stat} />
          ))}
        </div>
      </div>
    </div>
  );
}
