'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search, FileText, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { resumeConfig } from '@/config/resume';
import { useTheme } from '@/components/ThemeProvider';

interface NavbarProps {
  onSearchClick: () => void;
}

export default function Navbar({ onSearchClick }: NavbarProps) {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { toggleTheme } = useTheme();

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Achievements', href: '#achievements', id: 'achievements' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Profiles', href: '#profiles', id: 'profiles' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-35% 0px -45% 0px',
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    navLinks.forEach((link) => {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, link: typeof navLinks[0]) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(link.id);
    if (element) {
      const navbarHeight = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'py-3 bg-white/90 dark:bg-[#090D16]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 shadow-[0_4px_20px_rgba(15,23,42,0.05)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.4)]'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo Monogram */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, navLinks[0])}
            className="group flex items-center gap-3 cursor-pointer select-none"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#4F46E5] to-[#2563EB] text-white font-serif font-bold text-xs tracking-wider flex items-center justify-center shadow-sm shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              DN
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-lg md:text-xl text-[#0F172A] dark:text-white tracking-tight group-hover:text-[#4F46E5] dark:group-hover:text-indigo-400 transition-colors leading-none">
                Dyumna Negi
              </span>
              <span className="font-sans text-[11px] font-medium text-slate-500 dark:text-slate-400 tracking-wide leading-none mt-1">
                Software &amp; AI/ML Engineer
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 bg-white/90 dark:bg-slate-900/90 px-5 py-2 rounded-full border border-slate-200/90 dark:border-slate-800 shadow-[0_2px_12px_rgba(15,23,42,0.04)] backdrop-blur-md">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link)}
                className={`relative text-xs font-medium tracking-wide transition-all duration-200 hover:text-[#4F46E5] dark:hover:text-indigo-400 py-1 ${
                  activeSection === link.id
                    ? 'text-[#0F172A] dark:text-white font-bold'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {link.name}
                {activeSection === link.id && (
                  <motion.span
                    layoutId="activeIndicator"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#4F46E5] dark:bg-indigo-400 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Theme Toggle, Search Trigger & Visible Résumé Button */}
          <div className="hidden md:flex items-center gap-2.5">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              title="Toggle dark/light mode"
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-300 dark:hover:border-indigo-500/60 text-slate-600 dark:text-slate-300 hover:text-[#4F46E5] dark:hover:text-indigo-400 transition-all shadow-2xs cursor-pointer"
            >
              <Moon className="h-4 w-4 dark:hidden" />
              <Sun className="h-4 w-4 hidden dark:block text-amber-400" />
            </button>

            {/* Search command shortcut */}
            <button
              onClick={onSearchClick}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-300 dark:hover:border-indigo-500/60 text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white transition-all text-xs font-mono shadow-2xs cursor-pointer"
              title="Search Index (Cmd+K)"
            >
              <Search className="h-3.5 w-3.5 text-[#4F46E5] dark:text-indigo-400" />
              <span className="font-sans text-[11px]">Index</span>
              <kbd className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-1.5 py-0.5 rounded text-[10px] font-mono border border-slate-200 dark:border-slate-700">
                ⌘K
              </kbd>
            </button>

            {/* Résumé button (visible in header) */}
            <a
              href={resumeConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#4F46E5] hover:bg-[#4338CA] text-white shadow-sm shadow-indigo-500/20 hover:-translate-y-0.5 transition-all duration-200 font-sans"
            >
              <FileText className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-6 text-indigo-100" />
              <span>Résumé</span>
              <ArrowUpRight className="h-3 w-3 text-indigo-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"
            >
              <Moon className="h-4.5 w-4.5 dark:hidden" />
              <Sun className="h-4.5 w-4.5 hidden dark:block text-amber-400" />
            </button>
            <button
              onClick={onSearchClick}
              aria-label="Search"
              className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[#4F46E5] dark:text-indigo-400"
            >
              <Search className="h-4.5 w-4.5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[#0F172A] dark:text-white"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[68px] z-30 lg:hidden border-b border-slate-200 dark:border-slate-800 bg-white/98 dark:bg-[#090D16]/98 backdrop-blur-xl px-6 py-7 shadow-xl"
          >
            <nav className="flex flex-col gap-3.5 font-serif">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`text-lg transition-colors py-1 px-3 flex items-center justify-between ${
                    activeSection === link.id
                      ? 'text-[#0F172A] dark:text-white font-bold border-l-3 border-[#4F46E5] dark:border-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 rounded-r'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <span>{link.name}</span>
                </a>
              ))}
              <hr className="border-slate-200 dark:border-slate-800 my-2" />
              <div className="flex gap-3">
                <a
                  href={resumeConfig.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#4F46E5] text-white text-xs font-bold font-sans shadow-sm"
                >
                  <FileText className="h-4 w-4 text-indigo-100" />
                  <span>View Résumé</span>
                </a>
                <a
                  href={resumeConfig.resumeUrl}
                  download={resumeConfig.downloadFilename}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0F172A] dark:text-white text-xs font-bold font-sans shadow-2xs"
                >
                  <span>Download</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
