'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, Check, Loader2, Copy } from 'lucide-react';
import Magnetic from '@/components/ui/Magnetic';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('hello@xpanso.studio');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setErrorMsg('Please complete all form fields.');
      setStatus('error');
      return;
    }

    setStatus('loading');
    setErrorMsg('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setForm({ name: '', email: '', message: '' });
      } else {
        setErrorMsg(data.error || 'Something went wrong. Please try again.');
        setStatus('error');
      }
    } catch (err) {
      setErrorMsg('Network error. Check your connection and try again.');
      setStatus('error');
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full py-24 md:py-36 bg-rich-black px-6 md:px-12 border-t border-soft-white/5"
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">
        
        {/* Left Column: Contact branding & coordinates */}
        <div className="w-full lg:w-[45%] flex flex-col justify-between space-y-12">
          <div className="space-y-6">
            <span className="text-[10px] md:text-xs uppercase tracking-widest text-metallic-gold font-semibold block">
              07 / CONTACT
            </span>
            <h2 className="text-4xl md:text-6xl font-light text-soft-white tracking-tight leading-[1.05]">
              Let’s build <br />
              something <br />
              <span className="font-normal italic text-transparent bg-clip-text bg-gradient-to-r from-soft-white via-metallic-gold to-warm-silver">
                exceptional.
              </span>
            </h2>
            <p className="text-warm-silver text-sm md:text-base font-light leading-relaxed max-w-sm">
              Have a premium web application, design concept, or complex motion engineering task? Get in touch. We typically respond within 24 hours.
            </p>
          </div>

          {/* Contact Nodes */}
          <div className="space-y-6">
            {/* Email copying node */}
            <div className="flex items-center space-x-4 group">
              <div className="w-10 h-10 rounded-xl bg-graphite/40 border border-soft-white/5 flex items-center justify-center text-warm-silver group-hover:text-metallic-gold group-hover:border-metallic-gold/30 transition-all duration-300">
                <Mail className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] font-mono text-warm-silver/40 uppercase tracking-widest">
                  Direct Email
                </span>
                <div className="flex items-center space-x-2">
                  <a
                    href="mailto:hello@xpanso.studio"
                    className="text-sm md:text-base text-soft-white hover:text-metallic-gold transition-colors duration-300 font-light"
                  >
                    hello@xpanso.studio
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className="text-warm-silver/40 hover:text-metallic-gold transition-colors duration-300"
                    aria-label="Copy email"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-metallic-gold" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Social handles */}
            <div className="flex items-center space-x-6 pt-4">
              <Magnetic strength={0.3}>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-soft-white/5 bg-graphite/30 flex items-center justify-center text-warm-silver hover:text-metallic-gold hover:border-metallic-gold/30 transition-all duration-300"
                  aria-label="LinkedIn Profile"
                >
                  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                </a>
              </Magnetic>

              <Magnetic strength={0.3}>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-soft-white/5 bg-graphite/30 flex items-center justify-center text-warm-silver hover:text-metallic-gold hover:border-metallic-gold/30 transition-all duration-300"
                  aria-label="GitHub Profile"
                >
                  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
                </a>
              </Magnetic>
            </div>
          </div>

          <div className="text-[10px] font-mono tracking-widest text-warm-silver/30 uppercase">
            EST. 2026 // COPENHAGEN // GLOBAL REMOTE
          </div>
        </div>

        {/* Right Column: Premium Form */}
        <div className="w-full lg:w-[55%]">
          <form
            onSubmit={handleSubmit}
            className="p-8 md:p-10 rounded-2xl border border-soft-white/5 bg-graphite/10 backdrop-blur-sm space-y-8"
          >
            {/* Input field: Name */}
            <div className="relative group">
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleInputChange}
                required
                placeholder=" "
                className="w-full py-3 bg-transparent border-b border-soft-white/10 text-soft-white text-sm focus:border-metallic-gold/80 transition-colors duration-300 peer placeholder-shown:border-soft-white/10"
              />
              <label className="absolute left-0 top-3 text-xs md:text-sm text-warm-silver/40 uppercase tracking-widest transition-all duration-300 pointer-events-none peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-metallic-gold peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px]">
                Your Name
              </label>
            </div>

            {/* Input field: Email */}
            <div className="relative group">
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleInputChange}
                required
                placeholder=" "
                className="w-full py-3 bg-transparent border-b border-soft-white/10 text-soft-white text-sm focus:border-metallic-gold/80 transition-colors duration-300 peer placeholder-shown:border-soft-white/10"
              />
              <label className="absolute left-0 top-3 text-xs md:text-sm text-warm-silver/40 uppercase tracking-widest transition-all duration-300 pointer-events-none peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-metallic-gold peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px]">
                Email Address
              </label>
            </div>

            {/* Input field: Message */}
            <div className="relative group">
              <textarea
                name="message"
                value={form.message}
                onChange={handleInputChange}
                required
                rows={4}
                placeholder=" "
                className="w-full py-3 bg-transparent border-b border-soft-white/10 text-soft-white text-sm focus:border-metallic-gold/80 transition-colors duration-300 peer placeholder-shown:border-soft-white/10 resize-none"
              />
              <label className="absolute left-0 top-3 text-xs md:text-sm text-warm-silver/40 uppercase tracking-widest transition-all duration-300 pointer-events-none peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-metallic-gold peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px]">
                Project Scope Details
              </label>
            </div>

            {/* Error notifications */}
            <AnimatePresence>
              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-xs font-mono text-red-400 bg-red-950/20 border border-red-500/20 p-3 rounded"
                >
                  ERROR: {errorMsg}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Actions & Submit states */}
            <div className="pt-4 flex items-center justify-between">
              <div className="text-[9px] font-mono text-warm-silver/30 max-w-[200px] leading-relaxed uppercase">
                BY SUBMITTING, YOU AGREE TO OUR ENCRYPTED SECURE DATA TRANSFER
              </div>

              <Magnetic strength={0.15}>
                <button
                  type="submit"
                  disabled={status === 'loading' || status === 'success'}
                  className="relative px-8 py-3 rounded-full bg-soft-white text-rich-black text-xs font-semibold uppercase tracking-widest hover:bg-metallic-gold hover:text-rich-black transition-all duration-300 flex items-center space-x-2 shadow-lg disabled:bg-graphite/40 disabled:text-warm-silver/40 disabled:border disabled:border-soft-white/5 cursor-pointer disabled:cursor-not-allowed overflow-hidden group"
                >
                  <AnimatePresence mode="wait">
                    {status === 'loading' ? (
                      <motion.div
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center space-x-2"
                      >
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending</span>
                      </motion.div>
                    ) : status === 'success' ? (
                      <motion.div
                        key="success"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center space-x-2 text-metallic-gold"
                      >
                        <Check className="w-4 h-4" />
                        <span>Success</span>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="idle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center space-x-2"
                      >
                        <span>Send Message</span>
                        <Send className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </Magnetic>
            </div>
          </form>
        </div>

      </div>
    </section>
  );
}
