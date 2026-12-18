'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Layout, Database, BrainCircuit, BookOpen, Settings, Wrench, Cpu } from 'lucide-react';

interface SkillCategory {
  title: string;
  icon: React.ComponentType<any>;
  skills: string[];
}

export default function Skills() {
  const skillCategories: SkillCategory[] = [
    {
      title: 'Programming Languages',
      icon: Terminal,
      skills: ['C++', 'Java', 'Python', 'SQL', 'JavaScript'],
    },
    {
      title: 'Core CS Fundamentals',
      icon: BookOpen,
      skills: [
        'Data Structures & Algorithms',
        'Object-Oriented Programming',
        'Operating Systems',
        'Computer Networks',
        'Database Management Systems',
        'Software Architecture',
        'Concurrent Programming',
      ],
    },
    {
      title: 'Frameworks & Technologies',
      icon: Layout,
      skills: [
        'React.js',
        'TypeScript',
        'Node.js',
        'Express.js',
        'FastAPI',
        'Supabase',
        'REST APIs',
        'JWT Authentication',
        'OpenCV',
      ],
    },
    {
      title: 'Databases',
      icon: Database,
      skills: ['MongoDB', 'PostgreSQL'],
    },
    {
      title: 'Developer Tools',
      icon: Settings,
      skills: ['Git', 'GitHub', 'VS Code', 'Linux'],
    },
    {
      title: 'Tools & Other',
      icon: Wrench,
      skills: ['Postman', 'Figma'],
    },
    {
      title: 'Machine Learning',
      icon: BrainCircuit,
      skills: [
        'YOLOv8',
        'DINOv2',
        'Sentence Transformers',
        'Scikit-Learn',
        'LightGBM',
        'Pandas',
        'NumPy',
      ],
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
    <section id="skills" className="py-24 relative overflow-hidden bg-white dark:bg-slate-950/60 transition-colors duration-200">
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
            <Cpu className="h-3.5 w-3.5 text-[#4F46E5] dark:text-indigo-400" />
            <span className="tracking-widest">Technical Stack</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-extrabold text-[#0F172A] dark:text-white tracking-tight"
          >
            Skills &amp; Competencies
          </motion.h2>
          <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2 max-w-2xl">
            Programming languages, frameworks, databases, and machine learning tools.
          </p>
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        >
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                variants={cardVariants}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="relative rounded-2xl p-6 sm:p-7 flex flex-col justify-between bg-[#F8FAFC] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-[0_6px_22px_rgba(15,23,42,0.04)] dark:shadow-[0_6px_22px_rgba(0,0,0,0.4)] group hover:bg-white dark:hover:bg-slate-900 hover:shadow-[0_12px_32px_rgba(79,70,229,0.09)] hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-all duration-300 select-none"
              >
                {/* Header */}
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800/60 text-[#4F46E5] dark:text-indigo-400 shadow-2xs group-hover:bg-[#4F46E5] group-hover:text-white transition-colors duration-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-serif font-bold text-[#0F172A] dark:text-white tracking-tight group-hover:text-[#4F46E5] dark:group-hover:text-indigo-400 transition-colors">
                      {category.title}
                    </h3>
                  </div>

                  {/* Skill Badges */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-500/60 hover:bg-indigo-50/70 dark:hover:bg-indigo-950/60 hover:text-indigo-700 dark:hover:text-indigo-300 transition-all cursor-default shadow-2xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
