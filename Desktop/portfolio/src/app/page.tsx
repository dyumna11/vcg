'use client';

import React, { useState } from 'react';
import GridBackground from '@/components/GridBackground';
import CustomCursor from '@/components/CustomCursor';
import ScrollProgress from '@/components/ScrollProgress';
import CommandPalette from '@/components/CommandPalette';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import StatsStrip from '@/components/StatsStrip';
import Projects from '@/components/Projects';
import Achievements from '@/components/Achievements';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import About from '@/components/About';
import CodingProfiles from '@/components/CodingProfiles';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import FloatingDock from '@/components/FloatingDock';

export default function Home() {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#F8FAFC] dark:bg-[#090D16] text-[#0F172A] dark:text-slate-100 selection:bg-indigo-100 selection:text-indigo-950 dark:selection:bg-indigo-500/35 dark:selection:text-white transition-colors duration-200">
      {/* Background & Overlays */}
      <GridBackground />
      <CustomCursor />
      <ScrollProgress />
      
      {/* Search Command Palette Overlay */}
      <CommandPalette 
        isOpen={isCommandPaletteOpen} 
        setIsOpen={setIsCommandPaletteOpen} 
      />

      {/* Navigation Headers & Docks */}
      <Navbar onSearchClick={() => setIsCommandPaletteOpen(true)} />
      <FloatingDock onSearchClick={() => setIsCommandPaletteOpen(true)} />

      {/* Content Layout - Projects and Achievements immediately following Hero */}
      <main className="relative z-10 flex flex-col">
        <Hero />
        <StatsStrip />
        <Projects />
        <Achievements />
        <Experience />
        <Skills />
        <About />
        <CodingProfiles />
        <Contact />
      </main>

      {/* Footer & Back to top button */}
      <Footer />
      <BackToTop />
    </div>
  );
}
