'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Home, User, Cpu, Briefcase, FolderGit2, Award, Mail, FileText, ExternalLink, Terminal, ArrowRight, SunMoon } from 'lucide-react';
import { resumeConfig } from '@/config/resume';
import { useTheme } from '@/components/ThemeProvider';

interface CommandPaletteProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export default function CommandPalette({ isOpen, setIsOpen }: CommandPaletteProps) {
  const [search, setSearch] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { toggleTheme } = useTheme();

  const items = [
    { name: 'Home', icon: Home, action: () => scrollToSection('home'), category: 'Navigation' },
    { name: 'Projects', icon: FolderGit2, action: () => scrollToSection('projects'), category: 'Featured' },
    { name: 'Achievements & Milestones', icon: Award, action: () => scrollToSection('achievements'), category: 'Featured' },
    { name: 'Experience & Research', icon: Briefcase, action: () => scrollToSection('experience'), category: 'Navigation' },
    { name: 'Skills & Tech Stack', icon: Cpu, action: () => scrollToSection('skills'), category: 'Navigation' },
    { name: 'About & Education', icon: User, action: () => scrollToSection('about'), category: 'Navigation' },
    { name: 'Coding Profiles & Contests', icon: Terminal, action: () => scrollToSection('profiles'), category: 'Navigation' },
    { name: 'Contact Me', icon: Mail, action: () => scrollToSection('contact'), category: 'Navigation' },
    { name: 'Toggle Dark / Light Mode', icon: SunMoon, action: () => toggleTheme(), category: 'Actions' },
    { name: 'Download Résumé (PDF)', icon: FileText, action: () => window.open(resumeConfig.resumeUrl, '_blank'), category: 'Actions' },
    { name: 'GitHub Profile', icon: ExternalLink, action: () => window.open('https://github.com/dyumna11', '_blank'), category: 'Social' },
    { name: 'LinkedIn Profile', icon: ExternalLink, action: () => window.open('https://linkedin.com/in/dyumna-negi', '_blank'), category: 'Social' },
  ];

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(!isOpen);
      }
      if (!isOpen) return;

      if (e.key === 'Escape') {
        setIsOpen(false);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex(prev => (prev + 1) % filteredItems.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex(prev => (prev - 1 + filteredItems.length) % filteredItems.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredItems[activeIndex]) {
          filteredItems[activeIndex].action();
          setIsOpen(false);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, filteredItems, setIsOpen]);

  useEffect(() => {
    if (isOpen) {
      setSearch('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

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

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
      setIsOpen(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleBackdropClick}
          className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4 bg-slate-900/45 dark:bg-black/65 backdrop-blur-xs"
        >
          <motion.div
            ref={containerRef}
            initial={{ scale: 0.95, y: -20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: -20, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-[0_24px_64px_rgba(15,23,42,0.22)] dark:shadow-[0_24px_64px_rgba(0,0,0,0.65)]"
          >
            {/* Search Input */}
            <div className="flex items-center border-b border-slate-200 dark:border-slate-800 px-4 py-3.5 bg-slate-50 dark:bg-slate-950">
              <Search className="h-5 w-5 text-[#4F46E5] dark:text-indigo-400 mr-3" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search index, projects, credentials..."
                value={search}
                onChange={e => {
                  setSearch(e.target.value);
                  setActiveIndex(0);
                }}
                className="w-full bg-transparent text-sm text-[#0F172A] dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none font-sans"
              />
              <span className="rounded bg-indigo-50 dark:bg-indigo-950/80 px-2 py-0.5 text-xs text-[#4F46E5] dark:text-indigo-300 font-mono border border-indigo-200 dark:border-indigo-800">
                ESC
              </span>
            </div>

            {/* List */}
            <div className="max-h-[320px] overflow-y-auto p-2 bg-white dark:bg-slate-900">
              {filteredItems.length > 0 ? (
                <div className="space-y-0.5">
                  {filteredItems.map((item, index) => {
                    const Icon = item.icon;
                    const isActive = index === activeIndex;
                    return (
                      <div
                        key={item.name}
                        onClick={() => {
                          item.action();
                          setIsOpen(false);
                        }}
                        onMouseEnter={() => setActiveIndex(index)}
                        className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 cursor-pointer transition-all duration-150 ${
                          isActive
                            ? 'bg-indigo-50 dark:bg-indigo-950/80 text-[#0F172A] dark:text-white font-bold border border-indigo-200 dark:border-indigo-800/80'
                            : 'text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white border border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className={`h-4.5 w-4.5 ${isActive ? 'text-[#4F46E5] dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'}`} />
                          <span className="text-sm font-serif">{item.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono uppercase tracking-wider">{item.category}</span>
                          {isActive && <ArrowRight className="h-3 w-3 text-[#4F46E5] dark:text-indigo-400" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400 font-sans">
                  No matching sections or links found.
                </div>
              )}
            </div>

            {/* Keyboard Instructions Footer */}
            <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-4 py-2 text-[10px] text-slate-500 dark:text-slate-400 font-mono">
              <div className="flex items-center gap-2">
                <span>↑↓ navigate</span>
                <span>•</span>
                <span>enter select</span>
              </div>
              <div>
                <span>⌘K to toggle</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
