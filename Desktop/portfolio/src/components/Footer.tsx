'use client';

import React from 'react';
import { Mail, Award, ArrowUp } from 'lucide-react';
import { Github, Linkedin } from '@/components/SocialIcons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="py-12 border-t border-slate-800 bg-[#0F172A] text-slate-200 relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 z-10 relative">
        {/* Left Info: Monogram and copyright */}
        <div className="flex items-center gap-3.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#4F46E5] to-[#2563EB] text-white font-serif font-bold text-xs tracking-wider flex items-center justify-center shadow-sm">
            DN
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-base text-white tracking-tight">
              Dyumna Negi
            </span>
            <span className="font-mono text-[11px] text-slate-400 mt-0.5">
              © {new Date().getFullYear()} Dyumna Negi. All rights reserved.
            </span>
          </div>
        </div>

        {/* Center: Social Links */}
        <div className="flex items-center gap-5 text-slate-300">
          <a
            href="https://github.com/dyumna11"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Profile"
            className="hover:text-white hover:scale-110 transition-all p-1"
          >
            <Github className="h-4.5 w-4.5" />
          </a>
          <a
            href="https://linkedin.com/in/dyumna-negi"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn Profile"
            className="hover:text-sky-400 hover:scale-110 transition-all p-1"
          >
            <Linkedin className="h-4.5 w-4.5" />
          </a>
          <a
            href="mailto:dyumna.negi1@gmail.com"
            aria-label="Email Dyumna"
            className="hover:text-indigo-400 hover:scale-110 transition-all p-1"
          >
            <Mail className="h-4.5 w-4.5" />
          </a>
          <a
            href="https://leetcode.com/u/DyuNgi/"
            target="_blank"
            rel="noreferrer"
            aria-label="LeetCode Profile"
            className="hover:text-amber-400 hover:scale-110 transition-all p-1"
          >
            <Award className="h-4.5 w-4.5" />
          </a>
        </div>

        {/* Right: Back to top button */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 text-slate-200 hover:text-white text-xs font-mono font-bold tracking-wide py-2 px-4 rounded-xl border border-slate-700 bg-slate-800/80 hover:border-indigo-400 hover:bg-[#4F46E5] transition-all cursor-pointer shadow-2xs"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
