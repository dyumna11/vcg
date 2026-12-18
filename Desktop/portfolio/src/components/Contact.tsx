'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, AlertCircle, Phone, CheckCircle2 } from 'lucide-react';
import { Github, Linkedin } from '@/components/SocialIcons';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!form.name.trim()) newErrors.name = 'Name is required.';
    if (!form.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Please provide a valid email.';
    }
    if (!form.message.trim()) newErrors.message = 'Message cannot be empty.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('sending');

    // Simulate sending network request
    setTimeout(() => {
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    }, 1800);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 text-xs font-mono font-bold text-[#4F46E5] uppercase tracking-widest mb-2"
          >
            <Mail className="h-3.5 w-3.5 text-[#4F46E5]" />
            <span className="tracking-widest">Contact</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-extrabold text-[#0F172A] tracking-tight"
          >
            Get In Touch
          </motion.h2>
          <p className="font-sans text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
            Open to software engineering internships, full-stack projects, and technical collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Detail Column */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative rounded-2xl p-7 bg-[#F8FAFC] border border-slate-200 shadow-[0_12px_36px_rgba(15,23,42,0.06)] group select-none"
            >
              <h3 className="text-2xl font-serif font-bold text-[#0F172A] tracking-tight mb-3">
                Let&apos;s build something great
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6 font-sans font-normal">
                If you are looking for an engineer with strong foundations in algorithms, machine learning, or backend systems, feel free to reach out.
              </p>

              {/* Contact Information List */}
              <div className="space-y-3.5 font-mono text-xs border-t border-slate-200 pt-5">
                <a
                  href="mailto:dyumna.negi1@gmail.com"
                  className="flex items-center gap-3 text-[#0F172A] hover:text-[#4F46E5] transition-colors py-1 group/link"
                >
                  <div className="p-2 rounded-lg bg-indigo-50 border border-indigo-200 group-hover/link:bg-[#4F46E5] group-hover/link:text-white transition-colors">
                    <Mail className="h-4 w-4 text-[#4F46E5] group-hover/link:text-white" />
                  </div>
                  <span className="font-sans font-medium text-sm">dyumna.negi1@gmail.com</span>
                </a>

                <div className="flex items-center gap-3 text-[#0F172A] py-1">
                  <div className="p-2 rounded-lg bg-indigo-50 border border-indigo-200">
                    <Phone className="h-4 w-4 text-[#4F46E5]" />
                  </div>
                  <span className="font-sans font-medium text-sm text-[#0F172A]">+91 9068656899</span>
                </div>

                <a
                  href="https://linkedin.com/in/dyumna-negi"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-[#0F172A] hover:text-[#4F46E5] transition-colors py-1 group/link"
                >
                  <div className="p-2 rounded-lg bg-indigo-50 border border-indigo-200 group-hover/link:bg-[#4F46E5] group-hover/link:text-white transition-colors">
                    <Linkedin className="h-4 w-4 text-[#4F46E5] group-hover/link:text-white" />
                  </div>
                  <span className="font-sans font-medium text-sm">linkedin.com/in/dyumna-negi</span>
                </a>

                <a
                  href="https://github.com/dyumna11"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-[#0F172A] hover:text-[#4F46E5] transition-colors py-1 group/link"
                >
                  <div className="p-2 rounded-lg bg-indigo-50 border border-indigo-200 group-hover/link:bg-[#4F46E5] group-hover/link:text-white transition-colors">
                    <Github className="h-4 w-4 text-[#4F46E5] group-hover/link:text-white" />
                  </div>
                  <span className="font-sans font-medium text-sm">github.com/dyumna11</span>
                </a>
              </div>

              <div className="mt-6 pt-3.5 border-t border-slate-200 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>Jabalpur / Dehradun, India</span>
              </div>
            </motion.div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="relative rounded-2xl p-7 md:p-9 bg-[#F8FAFC] text-[#0F172A] border border-slate-200 shadow-[0_12px_40px_rgba(15,23,42,0.06)]"
            >
              <form onSubmit={handleSubmit} className="space-y-5 relative">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-xs font-mono font-bold text-[#0F172A] uppercase tracking-wider mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    disabled={status === 'sending'}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border bg-white text-sm text-[#0F172A] font-sans placeholder-slate-400 focus:outline-none transition-all shadow-2xs ${
                      errors.name
                        ? 'border-rose-500 focus:border-rose-600'
                        : 'border-slate-200 focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-500/20'
                    }`}
                    placeholder="Enter your name..."
                  />
                  {errors.name && (
                    <span className="text-[11px] text-rose-600 flex items-center gap-1 mt-1 font-sans">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.name}
                    </span>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label htmlFor="email" className="block text-xs font-mono font-bold text-[#0F172A] uppercase tracking-wider mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    disabled={status === 'sending'}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border bg-white text-sm text-[#0F172A] font-sans placeholder-slate-400 focus:outline-none transition-all shadow-2xs ${
                      errors.email
                        ? 'border-rose-500 focus:border-rose-600'
                        : 'border-slate-200 focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-500/20'
                    }`}
                    placeholder="name@example.com"
                  />
                  {errors.email && (
                    <span className="text-[11px] text-rose-600 flex items-center gap-1 mt-1 font-sans">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.email}
                    </span>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-xs font-mono font-bold text-[#0F172A] uppercase tracking-wider mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    disabled={status === 'sending'}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border bg-white text-sm text-[#0F172A] font-sans placeholder-slate-400 focus:outline-none transition-all resize-none shadow-2xs ${
                      errors.message
                        ? 'border-rose-500 focus:border-rose-600'
                        : 'border-slate-200 focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-500/20'
                    }`}
                    placeholder="Describe your inquiry, project, or role..."
                  />
                  {errors.message && (
                    <span className="text-[11px] text-rose-600 flex items-center gap-1 mt-1 font-sans">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.message}
                    </span>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="flex items-center justify-center gap-2.5 w-full py-3.5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-bold font-mono tracking-wider uppercase transition-all shadow-md shadow-indigo-500/20 hover:shadow-lg cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'sending' ? (
                    <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="h-3.5 w-3.5 text-indigo-100" />
                    </>
                  )}
                </button>

                {/* Success Animation Overlay */}
                <AnimatePresence>
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-white rounded-xl flex flex-col items-center justify-center text-center p-6 z-30"
                    >
                      <motion.div
                        initial={{ scale: 0.3 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                        className="mb-3 p-3 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200"
                      >
                        <CheckCircle2 className="h-8 w-8" />
                      </motion.div>
                      <h4 className="font-serif font-extrabold text-2xl text-[#0F172A] mb-1">
                        Message Sent
                      </h4>
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed max-w-[300px] font-sans">
                        Thank you for reaching out. Dyumna will review your message and reply as soon as possible.
                      </p>
                      <button
                        onClick={() => setStatus('idle')}
                        className="mt-5 text-xs text-[#4F46E5] font-bold font-mono hover:text-[#4338CA] transition-colors underline"
                      >
                        Send another message
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
