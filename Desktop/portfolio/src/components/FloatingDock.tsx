'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Search, Award, Sun, Moon } from 'lucide-react';
import { Github, Linkedin } from '@/components/SocialIcons';
import { useTheme } from '@/components/ThemeProvider';

interface FloatingDockProps {
  onSearchClick: () => void;
}

export default function FloatingDock({ onSearchClick }: FloatingDockProps) {
  const [isVisible, setIsVisible] = useState(false);
  const { toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const dockLinks = [
    { 
      name: 'GitHub', 
      icon: Github, 
      href: 'https://github.com/dyumna11', 
      color: 'hover:text-white hover:bg-slate-800' 
    },
    { 
      name: 'LinkedIn', 
      icon: Linkedin, 
      href: 'https://linkedin.com/in/dyumna-negi', 
      color: 'hover:text-sky-400 hover:bg-slate-800' 
    },
    { 
      name: 'Email', 
      icon: Mail, 
      href: 'mailto:dyumna.negi1@gmail.com', 
      color: 'hover:text-indigo-400 hover:bg-slate-800' 
    },
    { 
      name: 'LeetCode', 
      icon: Award, 
      href: 'https://leetcode.com/u/DyuNgi//', 
      color: 'hover:text-amber-400 hover:bg-slate-800' 
    },
  ];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 100, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 100, x: '-50%' }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="fixed bottom-6 left-1/2 z-40"
        >
          <div className="flex items-center gap-2.5 px-4 py-2 rounded-full border border-slate-700/80 bg-[#0F172A]/95 backdrop-blur-xl shadow-[0_12px_36px_rgba(15,23,42,0.35)]">
            {dockLinks.map((link) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  whileHover={{ y: -6, scale: 1.15 }}
                  className={`relative p-2.5 rounded-full text-slate-300 transition-all ${link.color}`}
                >
                  <Icon className="h-4.5 w-4.5" />
                  {/* Tooltip */}
                  <span className="absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded bg-[#0F172A] border border-slate-700 text-[10px] text-white opacity-0 hover:opacity-100 pointer-events-none transition-opacity font-mono font-medium whitespace-nowrap shadow-xl">
                    {link.name}
                  </span>
                </motion.a>
              );
            })}

            <div className="w-[1px] h-5 bg-slate-700 mx-0.5" />

            {/* Command Palette Search Trigger in Dock */}
            <motion.button
              whileHover={{ y: -6, scale: 1.15 }}
              onClick={onSearchClick}
              aria-label="Search Palette"
              className="relative p-2.5 rounded-full text-slate-300 hover:text-indigo-400 hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <Search className="h-4.5 w-4.5" />
            </motion.button>

            {/* Theme Toggle in Dock */}
            <motion.button
              whileHover={{ y: -6, scale: 1.15 }}
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="relative p-2.5 rounded-full text-slate-300 hover:text-amber-400 hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <Moon className="h-4.5 w-4.5 dark:hidden" />
              <Sun className="h-4.5 w-4.5 hidden dark:block text-amber-400" />
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
