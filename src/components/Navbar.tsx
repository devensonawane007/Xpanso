'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Magnetic from '@/components/ui/Magnetic';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Work', href: '#work' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Technology', href: '#tech' },
  { label: 'Credentials', href: '#resume' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? 'py-4 bg-rich-black/60 backdrop-blur-md border-b border-soft-white/5'
            : 'py-6 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="text-2xl font-bold tracking-widest text-soft-white select-none hover:text-metallic-gold transition-colors duration-300"
          >
            XPANSO<span className="text-metallic-gold">.</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Magnetic key={link.label} strength={0.25}>
                <a
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="relative text-sm uppercase tracking-widest text-warm-silver hover:text-soft-white transition-colors duration-300 py-2 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-metallic-gold after:origin-right after:scale-x-0 hover:after:origin-left hover:after:scale-x-100 after:transition-transform after:duration-300"
                >
                  {link.label}
                </a>
              </Magnetic>
            ))}
          </nav>

          {/* Call To Action */}
          <div className="hidden lg:block">
            <Magnetic strength={0.2}>
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, '#contact')}
                className="relative inline-flex items-center space-x-2 px-6 py-2.5 rounded-full border border-metallic-gold/30 hover:border-metallic-gold bg-graphite/40 text-sm uppercase tracking-widest text-soft-white transition-all duration-300 hover:bg-metallic-gold hover:text-rich-black overflow-hidden group"
              >
                <span>Start Conversation</span>
                <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
              </a>
            </Magnetic>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-soft-white hover:text-metallic-gold transition-colors duration-300 focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-rich-black/95 backdrop-blur-xl flex flex-col justify-between pt-24 pb-12 px-6 lg:hidden"
          >
            {/* Nav links list */}
            <div className="flex flex-col space-y-6 mt-10">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.label}
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                >
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-3xl font-light tracking-wider text-warm-silver hover:text-metallic-gold hover:pl-2 transition-all duration-300 block"
                  >
                    {link.label}
                  </a>
                </motion.div>
              ))}

              <motion.div
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: navLinks.length * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                className="pt-6"
              >
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, '#contact')}
                  className="inline-flex items-center space-x-2 text-xl font-medium text-metallic-gold hover:text-soft-white transition-colors duration-300 group"
                >
                  <span>Start Conversation</span>
                  <ArrowUpRight className="w-5 h-5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                </a>
              </motion.div>
            </div>

            {/* Footer detail */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="border-t border-soft-white/10 pt-6 flex flex-col space-y-2 text-xs tracking-widest uppercase text-warm-silver"
            >
              <span>XPANSO — DIGITAL STUDIO</span>
              <span className="text-soft-white/40">engineered with precision. designed to leave an impression.</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
