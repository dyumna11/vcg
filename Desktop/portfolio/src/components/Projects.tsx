'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, CheckCircle2, ChevronRight, AlertCircle, Cpu, Lock, ArrowRight, GitBranch, FolderGit2 } from 'lucide-react';
import { Github } from '@/components/SocialIcons';

interface ProjectCaseStudy {
  problem: string;
  solution: string;
  challenges: string;
  contributions: string[];
}

interface ProjectMetric {
  label: string;
  value: string;
}

interface Project {
  id: string;
  title: string;
  categories: string[];
  description: string;
  tech: string[];
  githubUrl: string;
  demoUrl?: string;
  image?: string;
  mockup: React.ReactNode;
  flowNodes: string[];
  metrics: ProjectMetric[];
  caseStudy: ProjectCaseStudy;
  projectNumber: string;
  caption: string;
  cardBg?: string;
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'backend', label: 'Backend' },
    { id: 'ml', label: 'Machine Learning' },
    { id: 'robotics', label: 'Robotics' },
    { id: 'opensource', label: 'Open Source' },
  ];

  const projects: Project[] = [
    {
      id: 'clearhire',
      projectNumber: '01',
      title: 'ClearHire — AI Hiring Transparency Platform',
      categories: ['fullstack', 'backend', 'opensource'],
      description: 'Built a production-ready hiring transparency platform that generates explainable candidate evaluation reports while protecting confidential assessment content.',
      tech: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Docker', 'Tailwind CSS'],
      githubUrl: 'https://github.com/dyumna11/clear-hire',
      image: '/images/projects/clearhire.png',
      caption: 'Candidate explainability · PostgreSQL RBAC',
      cardBg: 'bg-white',
      mockup: null,
      flowNodes: ['React (Client)', 'FastAPI (Gateway)', 'REST APIs', 'PostgreSQL (RBAC DB)'],
      metrics: [
        { label: 'Architecture', value: 'Production Ready' },
        { label: 'Interface Layer', value: 'REST APIs' },
        { label: 'Deployment', value: 'Dockerized' },
        { label: 'Security Schema', value: 'Authentication' },
      ],
      caseStudy: {
        problem: 'Recruitment pipelines suffer from opaque screening logs, lack candidate evaluation explainability, and risk leaking proprietary assessment questions to applicants during review.',
        solution: 'Developed an end-to-end transparent scoring mechanism using FastAPI and React. Implemented role-based credentials ensuring candidates view explanation indices while keeping backend matrices hidden.',
        challenges: 'Designing a modular backend authentication hierarchy and building database schemas that maintain absolute audit capability on candidates metadata without performance overhead.',
        contributions: [
          'Designed modular API authentication middleware separating Recruiter and Candidate layers.',
          'Engineered highly optimized relational PostgreSQL database schemas with indexing keys.',
          'Configured multi-container Docker environments to bundle backend, database, and client services.'
        ]
      }
    },
    {
      id: 'myntra-resell',
      projectNumber: '02',
      title: 'Myntra Resell — AI-Powered Circular Fashion Marketplace',
      categories: ['fullstack', 'ml'],
      description: 'Designed an AI-powered circular fashion marketplace that streamlines resale through image-based product cataloging, intelligent pricing, and personalized product discovery.',
      tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Python', 'Computer Vision', 'Machine Learning'],
      githubUrl: 'https://github.com/sameeksha-87/myntra-resell',
      image: '/images/projects/myntra-resell.png',
      caption: 'Top 100 of 56,000+ teams · WeForShe HackerRamp',
      cardBg: 'bg-white',
      mockup: null,
      flowNodes: [
        'React (Client)',
        'Express (Server)',
        'MongoDB (Product DB)',
        'Computer Vision',
        'Pricing Engine',
        'Recommendation Engine'
      ],
      metrics: [
        { label: 'Product Intelligence', value: 'AI Cataloging' },
        { label: 'Pricing System', value: 'Dynamic Pricing' },
        { label: 'Discovery Engine', value: 'Personalized Recommendations' },
        { label: 'Marketplace', value: 'Circular Fashion' },
      ],
      caseStudy: {
        problem: 'Reselling pre-owned clothing often requires sellers to manually create product listings, enter product attributes, determine appropriate pricing, and find relevant buyers, creating friction throughout the resale journey.',
        solution: 'Designed an AI-powered resale marketplace that uses image-based product recognition and attribute extraction to simplify listing creation, combines product condition and market signals for intelligent pricing, and provides personalized product discovery for buyers.',
        challenges: 'Designing an end-to-end marketplace workflow that connects image processing, product catalog generation, pricing intelligence, recommendation logic, and buyer-seller interactions while maintaining a simple and intuitive user experience.',
        contributions: [
          'Designed an AI Snap-to-Catalog workflow for extracting clothing attributes from uploaded product images and generating structured marketplace listings.',
          'Developed an intelligent pricing workflow considering product attributes, condition, brand, demand, and comparable listings to recommend resale prices.',
          'Designed personalized recommendation flows based on user preferences, browsing behavior, product categories, and marketplace activity.',
          'Architected buyer and seller marketplace workflows including product discovery, listing management, wishlist interactions, and resale operations.'
        ]
      }
    },
    {
      id: 'resume-analyzer',
      projectNumber: '03',
      title: 'AI Resume Analyzer',
      categories: ['fullstack', 'ml', 'opensource'],
      description: 'Built an intelligent resume analysis platform capable of semantic resume-job matching, ATS scoring, and AI-powered resume improvement suggestions.',
      tech: ['React', 'FastAPI', 'Gemini API', 'Sentence Transformers', 'Python'],
      githubUrl: 'https://github.com/dyumna11/ai-resume-analyzer',
      caption: 'Semantic vector similarity · 120ms latency',
      cardBg: 'bg-white',
      mockup: (
        <div className="w-full h-full bg-gradient-to-br from-indigo-50 to-violet-100/80 dark:from-indigo-950/80 dark:to-slate-900 p-5 flex flex-col justify-between text-[#0F172A] dark:text-slate-100 font-mono text-[9px]">
          <div className="flex items-center justify-between border-b border-indigo-200 dark:border-indigo-800/60 pb-2">
            <span className="font-bold text-[8px] uppercase tracking-wider text-[#0F172A] dark:text-white">ATS Vector Matching</span>
            <span className="text-[#4F46E5] dark:text-indigo-300 text-[8px] font-bold bg-white dark:bg-slate-800 px-2 py-0.5 rounded border border-indigo-200 dark:border-indigo-700">Gemini API</span>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center py-4">
            <div className="w-20 h-20 rounded-full border-2 border-dashed border-indigo-400 flex flex-col items-center justify-center bg-white dark:bg-slate-900 shadow-sm">
              <span className="text-base font-bold font-mono text-[#4F46E5] dark:text-indigo-400">87%</span>
              <span className="text-[7px] text-slate-600 dark:text-slate-400 font-semibold uppercase">Similarity</span>
            </div>
            <span className="text-[8px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-medium font-sans mt-2">Semantic ATS Index</span>
          </div>
          <div className="flex justify-between border-t border-indigo-200 dark:border-indigo-800/60 pt-2 text-[8px] text-slate-600 dark:text-slate-400">
            <span>Model: all-MiniLM-L6-v2</span>
            <span className="font-bold text-[#0F172A] dark:text-white">Latency: 120ms</span>
          </div>
        </div>
      ),
      flowNodes: ['React (Client)', 'FastAPI REST', 'Sentence Transformers', 'Gemini API (Extraction)'],
      metrics: [
        { label: 'Parser Processing', value: 'File Upload Pipeline' },
        { label: 'Execution', value: 'Async Processing' },
        { label: 'Model Backend', value: 'Sentence Transformers' },
        { label: 'Evaluation Engine', value: 'ATS Matching' },
      ],
      caseStudy: {
        problem: 'Classic ATS systems rely on exact keyword matches, leading to screening dropouts for highly qualified candidates who use synonyms or custom phrasing.',
        solution: 'Built an intelligent resume evaluation platform using local Sentence Transformers to construct vector representations and compare resume embeddings against job descriptions semantically.',
        challenges: 'Creating a highly concurrent file upload pipeline capable of async PDF parsing and formatting unstructured outputs into structured JSON via LLM prompts.',
        contributions: [
          'Developed an async processing queue in FastAPI for parsing incoming resume files.',
          'Built semantic matching vector matrices using local sentence transformers models.',
          'Integrated Gemini API prompts for structured ATS scoring and custom interview prep guides.'
        ]
      }
    },
    {
      id: 'medical-reminder',
      projectNumber: '04',
      title: 'Medical Reminder System',
      categories: ['fullstack', 'backend'],
      description: 'Engineered a production-ready full-stack MERN application exposing REST APIs for medication scheduling, reminder tracking, and notification management.',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Resend', 'Node-Cron'],
      githubUrl: 'https://github.com/dyumna11/medical-reminder',
      caption: 'Minute-by-minute Node-Cron · JWT Auth',
      cardBg: 'bg-white',
      mockup: (
        <div className="w-full h-full bg-gradient-to-br from-amber-50 to-orange-100/70 dark:from-amber-950/60 dark:to-slate-900 p-5 flex flex-col justify-between text-[#0F172A] dark:text-slate-100 font-mono text-[9px]">
          <div className="flex items-center justify-between border-b border-amber-200 dark:border-amber-800/60 pb-2">
            <span className="font-bold text-[8px] uppercase tracking-wider text-[#0F172A] dark:text-white">MERN Schedule Engine</span>
            <span className="text-amber-700 dark:text-amber-300 text-[8px] font-bold bg-white dark:bg-slate-800 px-2 py-0.5 rounded border border-amber-200 dark:border-amber-700">● ACTIVE CRON</span>
          </div>
          <div className="flex-1 flex flex-col justify-center gap-2 py-2">
            <div className="bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-800/60 p-2.5 rounded-lg flex items-center justify-between shadow-2xs">
              <div>
                <span className="text-[#0F172A] dark:text-white text-[10px] font-bold font-serif">Dosage Trigger</span>
                <p className="text-[8px] text-slate-500 dark:text-slate-400">Alerts sent via Resend Mailer API</p>
              </div>
              <span className="text-amber-800 dark:text-amber-200 text-[7px] bg-amber-100 dark:bg-amber-900/60 px-2 py-0.5 rounded font-bold uppercase">
                JWT Secured
              </span>
            </div>
            <div className="flex justify-between items-center text-[8px] text-slate-600 dark:text-slate-400">
              <span>Next Interval: 60s Scan</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-400">Mailer Status: OK</span>
            </div>
          </div>
          <div className="flex justify-between items-center text-[8px] text-slate-500 dark:text-slate-400 border-t border-amber-200 dark:border-amber-800/60 pt-2">
            <span>Server: Express / Node.js</span>
            <span className="font-bold text-[#0F172A] dark:text-white">Database: MongoDB</span>
          </div>
        </div>
      ),
      flowNodes: ['React (Client)', 'Express (Server)', 'MongoDB (DB)', 'Node-Cron', 'Resend Mailer'],
      metrics: [
        { label: 'Stack Architecture', value: 'MERN Stack' },
        { label: 'Security Layer', value: 'Authentication' },
        { label: 'Mailing Relay', value: 'Email reminders' },
        { label: 'Job Automation', value: 'Cron jobs' },
      ],
      caseStudy: {
        problem: 'Patient medication adherence drops significantly without active scheduling alerts, especially for complex medication routines with different daily timings.',
        solution: 'Engineered a production-ready MERN application exposing REST APIs for medication scheduling, reminder tracking, and notification management, secured via JWT and bcrypt-based authentication.',
        challenges: 'Automated real-time email alerts using Node-Cron and Resend, scanning database schedules and processing reminder events every minute without causing event-loop blockage.',
        contributions: [
          'Exposed robust REST APIs for CRUD operations on patient medication routines.',
          'Built cron scheduling tasks to check active schedules at minute-by-minute intervals.',
          'Integrated role-based authentication, protected routes, and persistent sessions using JWT.'
        ]
      }
    },
    {
      id: 'traffic-forecasting',
      projectNumber: '05',
      title: 'Traffic Demand Forecasting for Smart Signal Systems',
      categories: ['backend', 'ml'],
      description: 'Designed an end-to-end traffic forecasting pipeline capable of predicting traffic demand for intelligent traffic signal optimization using gradient boosting techniques.',
      tech: ['Python', 'CatBoost', 'Pandas', 'NumPy', 'Scikit-learn'],
      githubUrl: 'https://github.com/dyumna11/traffic-forecasting',
      caption: '15+ Geospatial features · Geohash grid',
      cardBg: 'bg-white',
      mockup: (
        <div className="w-full h-full bg-gradient-to-br from-emerald-50 to-teal-100/70 dark:from-emerald-950/60 dark:to-slate-900 p-5 flex flex-col justify-between text-[#0F172A] dark:text-slate-100 font-mono text-[9px]">
          <div className="flex items-center justify-between border-b border-emerald-200 dark:border-emerald-800/60 pb-2">
            <span className="font-bold text-[8px] uppercase tracking-wider text-[#0F172A] dark:text-white">CatBoost Regression</span>
            <span className="text-emerald-700 dark:text-emerald-300 text-[8px] font-bold bg-white dark:bg-slate-800 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-700">R²: 0.95</span>
          </div>
          <div className="flex-1 flex flex-col justify-center gap-1.5 py-2">
            <div className="flex items-end gap-1.5 h-16 border-b border-emerald-200 dark:border-emerald-800/60 px-2 pb-1">
              <div className="w-full bg-white dark:bg-slate-800 h-[30%] border border-emerald-200 dark:border-emerald-800" />
              <div className="w-full bg-emerald-500 h-[95%] relative rounded-t-xs">
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[7px] text-[#0F172A] dark:text-white font-bold font-mono">0.95</span>
              </div>
              <div className="w-full bg-white dark:bg-slate-800 h-[52%] border border-emerald-200 dark:border-emerald-800" />
              <div className="w-full bg-white dark:bg-slate-800 h-[38%] border border-emerald-200 dark:border-emerald-800" />
            </div>
            <div className="flex justify-between text-[7px] text-slate-600 dark:text-slate-400">
              <span>Geohash 4</span>
              <span>Grid 8</span>
              <span>Grid 12</span>
            </div>
          </div>
          <div className="flex justify-between items-center text-[8px] text-slate-500 dark:text-slate-400 border-t border-emerald-200 dark:border-emerald-800/60 pt-2">
            <span>Model: CatBoost Regressor</span>
            <span className="font-bold text-[#0F172A] dark:text-white">Features: 15+</span>
          </div>
        </div>
      ),
      flowNodes: ['Raw Traffic Data', 'Geohash & Cyclical Encoding', 'CatBoost Regressor', 'Prediction API'],
      metrics: [
        { label: 'Model Evaluation', value: '0.95 R² Score' },
        { label: 'Data Engineering', value: '15+ Features Engineered' },
        { label: 'Time Encoding', value: 'Sine/Cosine Cyclical' },
        { label: 'Spatial Mapping', value: 'Hierarchical Geohash' },
      ],
      caseStudy: {
        problem: 'Intelligent traffic signals require real-time forecasts to dynamically adjust light intervals, but spatial-temporal data features are complex, noisy, and highly non-linear.',
        solution: 'Designed a complete data preprocessing and forecasting pipeline. Cyclical sine/cosine transforms encode hours/days, and hierarchical geohashes map geographic road points for a CatBoost model.',
        challenges: 'Managing spatial-temporal relationships without overfitting, and keeping predictions fast enough for active signal integrations.',
        contributions: [
          'Engineered 15+ geospatial, road-network, and temporal parameters from raw municipal logs.',
          'Built hierarchical geohash grids to represent grid-level road intersections.',
          'Developed a modular pipeline for preprocessing, cross-validation, and high-frequency model inference.'
        ]
      }
    },
    {
      id: 'drone-navigation',
      projectNumber: '06',
      title: 'Autonomous Drone Waypoint Logging & Navigation',
      categories: ['backend', 'robotics'],
      description: 'Developed an autonomous waypoint logging and navigation system capable of recording GPS coordinates during manual flight and replaying them autonomously using DroneKit and MAVLink.',
      tech: ['Python', 'DroneKit', 'MAVLink', 'GPS', 'Mission Planner'],
      githubUrl: 'https://github.com/dyumna11/drone-autonomous-navigation',
      caption: 'MAVLink telemetry deck · DroneKit GPS replay',
      cardBg: 'bg-white',
      mockup: (
        <div className="w-full h-full bg-gradient-to-br from-sky-50 to-blue-100/70 dark:from-sky-950/60 dark:to-slate-900 p-5 flex flex-col justify-between text-[#0F172A] dark:text-slate-100 font-mono text-[9px]">
          <div className="flex items-center justify-between border-b border-sky-200 dark:border-sky-800/60 pb-2">
            <span className="font-bold text-[8px] uppercase tracking-wider text-[#0F172A] dark:text-white">Telemetry Deck</span>
            <span className="text-[#0284C7] dark:text-sky-300 text-[8px] font-bold bg-white dark:bg-slate-800 px-2 py-0.5 rounded border border-sky-200 dark:border-sky-700">CONNECTED</span>
          </div>
          <div className="flex-1 flex flex-col justify-center gap-1.5 py-1 text-[8px]">
            <div className="flex justify-between border-b border-sky-200/70 dark:border-sky-800/50 pb-1">
              <span>GPS Satellites: 12</span>
              <span className="font-bold text-[#0F172A] dark:text-white">HDOP: 0.85m</span>
            </div>
            <div className="flex justify-between border-b border-sky-200/70 dark:border-sky-800/50 pb-1">
              <span>Yaw: 142.4 deg</span>
              <span className="font-bold text-[#0F172A] dark:text-white">Pitch: 2.1 deg</span>
            </div>
            <div className="flex justify-between">
              <span>Waypoint Status:</span>
              <span className="font-bold text-[#0284C7] dark:text-sky-400">LOGGED (WP_04)</span>
            </div>
          </div>
          <div className="flex justify-between items-center text-[8px] text-slate-500 dark:text-slate-400 border-t border-sky-200 dark:border-sky-800/60 pt-2">
            <span>Protocol: MAVLink v2</span>
            <span className="font-bold text-[#0F172A] dark:text-white">DroneKit Python</span>
          </div>
        </div>
      ),
      flowNodes: ['RC Controller', 'Waypoint Logger (RC Event)', 'DroneKit API Wrapper', 'MAVLink Protocol', 'Autopilot Control'],
      metrics: [
        { label: 'Protocol Connection', value: 'MAVLink Protocol' },
        { label: 'Mission State', value: 'Autonomous Navigation' },
        { label: 'Sensor Processing', value: 'GPS Telemetry' },
        { label: 'Autopilot Control', value: 'DroneKit Interface' },
      ],
      caseStudy: {
        problem: 'Autonomous survey flight paths require complex manual coordinate programming in ground stations, which is slow and unfeasible for real-time tactical waypoint recording.',
        solution: 'Developed a Python-based telemetry logging module that records exact spatial waypoints on-the-fly via RC radio switch events, then commands autopilot navigation replay.',
        challenges: 'Handling real-time telemetry fluctuations, filtering out GPS coordinate noise, and ensuring safety fail-safes trigger on loss of communication.',
        contributions: [
          'Implemented RC switch event triggers to log high-accuracy GPS coordinates.',
          'Built MAVLink command loops to send pitch, roll, and coordinate waypoints directly to the vehicle.',
          'Designed automated fail-safes including connection status monitoring and RTL (Return to Launch) procedures.'
        ]
      }
    }
  ];

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.categories.includes(activeFilter));

  const toggleExpand = (id: string) => {
    setExpandedProjectId(prev => (prev === id ? null : id));
  };

  return (
    <section id="projects" className="py-20 relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-indigo-50/35 to-[#F8FAFC] dark:from-[#090D16] dark:via-indigo-950/15 dark:to-[#090D16] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 text-xs font-mono font-bold text-[#4F46E5] dark:text-indigo-400 uppercase tracking-widest mb-1.5"
            >
              <FolderGit2 className="h-3.5 w-3.5 text-[#4F46E5] dark:text-indigo-400" />
              <span>Selected Work</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl font-serif font-extrabold text-[#0F172A] dark:text-white tracking-tight"
            >
              Featured Projects
            </motion.h2>
            <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2 max-w-2xl">
              Production applications, backend architectures, and machine learning pipelines.
            </p>
          </div>

          {/* Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm w-fit"
          >
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => {
                  setActiveFilter(f.id);
                  setExpandedProjectId(null);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-sans font-semibold tracking-wide transition-all cursor-pointer ${
                  activeFilter === f.id
                    ? 'bg-[#4F46E5] text-white shadow-sm shadow-indigo-500/20'
                    : 'text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {f.label}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Projects Showcase */}
        <div className="space-y-10">
          {filteredProjects.map((project, idx) => {
            const isExpanded = expandedProjectId === project.id;
            return (
              <motion.div
                key={project.id}
                layout="position"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`relative rounded-2xl border border-slate-200 dark:border-slate-800 ${project.cardBg || 'bg-white'} dark:bg-slate-900 shadow-[0_8px_30px_rgba(15,23,42,0.05)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.4)] overflow-hidden transition-all duration-300 group hover:border-indigo-300 dark:hover:border-indigo-500/50 hover:shadow-[0_14px_40px_rgba(79,70,229,0.1)]`}
              >
                {/* Upper Project Box */}
                <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-slate-200 dark:border-slate-800">
                  {/* Left Side: Clean Screenshot / System Preview Frame */}
                  <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-center bg-slate-50/70 dark:bg-slate-950/60 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 relative">
                    <div className="w-full rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                      <div className="px-3.5 py-2 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/80 flex items-center justify-between">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#4F46E5] dark:text-indigo-400">
                          Project {project.projectNumber}
                        </span>
                        <span className="font-mono text-[9px] text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                          {project.image ? 'Screenshot' : 'Architecture Preview'}
                        </span>
                      </div>

                      <div className="relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                        {project.image ? (
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          project.mockup
                        )}
                      </div>

                      <div className="px-3.5 py-2.5 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
                        <span className="font-mono text-[11px] font-medium text-slate-700 dark:text-slate-300 block truncate">
                          {project.caption}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right Side: Case Study Header Info */}
                  <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      {/* Categories badge & Open source tag */}
                      <div className="flex items-center justify-between mb-3.5">
                        <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#4F46E5] dark:text-indigo-300 px-2.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200/80 dark:border-indigo-800/70">
                          {project.categories
                            .filter((c) => c !== 'opensource')
                            .map((c) => (c === 'ml' ? 'AI / Machine Learning' : c.toUpperCase()))
                            .join(' & ')}
                        </span>
                        {project.categories.includes('opensource') && (
                          <span className="flex items-center gap-1.5 text-[10px] font-mono text-amber-800 dark:text-amber-300 font-bold bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded border border-amber-200 dark:border-amber-800/70">
                            <GitBranch className="h-3 w-3 text-amber-600 dark:text-amber-400" /> OPEN SOURCE
                          </span>
                        )}
                      </div>

                      {/* Title in Editorial Serif */}
                      <h3 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#0F172A] dark:text-white tracking-tight group-hover:text-[#4F46E5] dark:group-hover:text-indigo-400 transition-colors mb-3 leading-snug">
                        {project.title}
                      </h3>

                      {/* Description */}
                      <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6 font-sans font-normal">
                        {project.description}
                      </p>
                    </div>

                    {/* Stats, Tags & Actions */}
                    <div className="space-y-4">
                      {/* Tech stack badges */}
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-md text-[10px] font-mono font-medium text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Metrics grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {project.metrics.map((metric, mIdx) => (
                          <div
                            key={mIdx}
                            className="bg-slate-50/70 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-2.5 rounded-xl text-center"
                          >
                            <div className="text-[11px] font-bold text-[#0F172A] dark:text-white font-mono tracking-tight">
                              {metric.value}
                            </div>
                            <div className="text-[8px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                              {metric.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Action buttons & Expand Drawer button */}
                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 dark:border-slate-800 pt-4">
                        <div className="flex gap-2.5">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-500 bg-white dark:bg-slate-800 hover:bg-indigo-50/50 dark:hover:bg-slate-700 text-[#0F172A] dark:text-slate-100 text-xs font-sans font-semibold transition-all shadow-2xs"
                          >
                            <Github className="h-4 w-4 text-[#4F46E5] dark:text-indigo-400" />
                            <span>Repository</span>
                          </a>
                          {project.demoUrl && project.demoUrl !== '#' && (
                            <a
                              href={project.demoUrl}
                              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-sans font-semibold transition-all shadow-xs"
                            >
                              <span>Launch Demo</span>
                              <ExternalLink className="h-3.5 w-3.5 text-indigo-100" />
                            </a>
                          )}
                        </div>

                        <button
                          onClick={() => toggleExpand(project.id)}
                          className="flex items-center gap-1 text-[#4F46E5] dark:text-indigo-400 hover:text-[#4338CA] dark:hover:text-indigo-300 text-xs font-bold font-mono tracking-wide py-2 px-3 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-950/60 transition-all cursor-pointer"
                        >
                          <span>{isExpanded ? 'Fold Case Study' : 'Read Case Study'}</span>
                          <ChevronRight
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isExpanded ? 'rotate-90' : ''
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* System Architecture Node Flow */}
                <div className="px-6 md:px-8 py-3 bg-slate-50/80 dark:bg-slate-950/60 flex flex-col sm:flex-row sm:items-center gap-2 border-b border-slate-200 dark:border-slate-800">
                  <div className="text-[9px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 sm:w-32 flex-shrink-0 font-mono">
                    System Architecture:
                  </div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[9px]">
                    {project.flowNodes.map((node, nodeIdx) => (
                      <React.Fragment key={nodeIdx}>
                        {nodeIdx > 0 && <ArrowRight className="h-3 w-3 text-indigo-400 flex-shrink-0" />}
                        <span className="px-2.5 py-1 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-slate-200 font-medium shadow-2xs">
                          {node}
                        </span>
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                {/* Animated Drawer Expansion for Case Study */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                      className="overflow-hidden bg-slate-50/50 dark:bg-slate-950/50 border-t border-slate-200 dark:border-slate-800"
                    >
                      <div className="p-6 md:p-8 space-y-5">
                        {/* Problems & Solutions */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-900/60 shadow-2xs">
                            <div className="flex items-center gap-2 mb-2 text-rose-700 dark:text-rose-400 font-bold text-xs uppercase tracking-wider font-mono">
                              <AlertCircle className="h-4 w-4" />
                              <span>Problem Statement</span>
                            </div>
                            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
                              {project.caseStudy.problem}
                            </p>
                          </div>

                          <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-900/60 shadow-2xs">
                            <div className="flex items-center gap-2 mb-2 text-emerald-700 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider font-mono">
                              <CheckCircle2 className="h-4 w-4" />
                              <span>Engineered Solution</span>
                            </div>
                            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
                              {project.caseStudy.solution}
                            </p>
                          </div>
                        </div>

                        {/* Challenges & Contributions */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-sky-200 dark:border-sky-900/60 shadow-2xs">
                            <div className="flex items-center gap-2 mb-2 text-sky-700 dark:text-sky-400 font-bold text-xs uppercase tracking-wider font-mono">
                              <Lock className="h-4 w-4" />
                              <span>Engineering Challenges & Decisions</span>
                            </div>
                            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
                              {project.caseStudy.challenges}
                            </p>
                          </div>

                          <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-900/60 shadow-2xs">
                            <div className="flex items-center gap-2 mb-2 text-[#4F46E5] dark:text-indigo-400 font-bold text-xs uppercase tracking-wider font-mono">
                              <Cpu className="h-4 w-4" />
                              <span>Key Technical Contributions</span>
                            </div>
                            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 font-sans">
                              {project.caseStudy.contributions.map((contribution, cIdx) => (
                                <li key={cIdx} className="flex items-start gap-2">
                                  <span className="text-[#4F46E5] dark:text-indigo-400 font-bold mt-0.5">•</span>
                                  <span>{contribution}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
