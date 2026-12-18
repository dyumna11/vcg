'use client';

import React from 'react';

export default function GridBackground() {
  return (
    <div className="fixed inset-0 -z-50 w-full h-full bg-[#F8FAFC] dark:bg-[#090D16] overflow-hidden pointer-events-none select-none transition-colors duration-200">
      {/* Crisp gradient wash */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-50/70 via-[#F8FAFC] to-sky-50/50 dark:from-indigo-950/35 dark:via-[#090D16] dark:to-sky-950/20" />

      {/* Subtle engineering dot-grid */}
      <div className="absolute inset-0 surface-dotgrid opacity-55 dark:opacity-45" />

      {/* Soft vibrant ambient glows */}
      <div className="absolute -top-32 right-[4%] w-[560px] h-[560px] rounded-full bg-gradient-to-br from-indigo-200/35 via-sky-200/25 to-transparent dark:from-indigo-600/15 dark:via-sky-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 -left-20 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-sky-200/30 via-indigo-100/25 to-transparent dark:from-sky-600/15 dark:via-indigo-500/10 blur-[140px] pointer-events-none" />
    </div>
  );
}
