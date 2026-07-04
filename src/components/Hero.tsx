'use client';

import React from 'react';
import { motion } from 'framer-motion';
import ParticleSculpture from '@/components/ParticleSculpture';
import Magnetic from '@/components/ui/Magnetic';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const targetElement = document.querySelector(id);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const textVariants = {
    hidden: { y: 60, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number], // Custom premium ease-out
      },
    },
  };

  const buttonGroupVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 1.0,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex flex-col justify-center items-center overflow-hidden bg-rich-black px-6 md:px-12 pt-20"
    >
      {/* Background radial lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(26,26,26,0.5)_0%,rgba(8,8,8,1)_80%)] pointer-events-none" />
      
      {/* Subtle ambient lighting grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.005)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)] pointer-events-none" />

      {/* Floating Canvas Sculpture */}
      <ParticleSculpture />

      {/* Content */}
      <div className="relative max-w-5xl mx-auto text-center z-20 flex flex-col items-center select-none pointer-events-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Subtitle tag */}
          <motion.div
            variants={textVariants}
            className="inline-flex items-center space-x-2 border border-metallic-gold/15 bg-graphite/35 px-4.5 py-1.5 rounded-full mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-metallic-gold animate-pulse" />
            <span className="text-[10px] md:text-xs uppercase tracking-widest text-warm-silver">
              XPANSO STUDIO — CREATIVE ENGINEERING
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={textVariants}
            className="text-4xl md:text-6xl lg:text-7xl font-extralight tracking-tight text-soft-white leading-[1.1] mb-6 max-w-4xl"
          >
            Designing Digital Experiences <br />
            <span className="font-normal italic text-transparent bg-clip-text bg-gradient-to-r from-soft-white via-metallic-gold to-warm-silver">
              That Feel Premium.
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={textVariants}
            className="text-base md:text-lg lg:text-xl text-warm-silver font-light max-w-2xl leading-relaxed mb-12"
          >
            We craft modern websites and web applications that combine thoughtful design with high-performance engineering.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={buttonGroupVariants}
            className="flex flex-col sm:flex-row items-center gap-4 md:gap-6"
          >
            <Magnetic strength={0.15}>
              <button
                onClick={() => handleScrollTo('#work')}
                className="w-48 py-3 rounded-full bg-soft-white text-rich-black text-xs font-semibold uppercase tracking-widest hover:bg-metallic-gold hover:text-rich-black transition-colors duration-300 shadow-xl cursor-pointer"
              >
                View Our Work
              </button>
            </Magnetic>

            <Magnetic strength={0.15}>
              <button
                onClick={() => handleScrollTo('#contact')}
                className="w-48 py-3 rounded-full border border-soft-white/10 bg-transparent text-soft-white text-xs font-semibold uppercase tracking-widest hover:border-metallic-gold transition-colors duration-300 flex items-center justify-center space-x-2 cursor-pointer group"
              >
                <span>Start Conversation</span>
                <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
              </button>
            </Magnetic>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Down Hint */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: [0, 0.7, 0], y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut', delay: 1.5 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center cursor-pointer z-20 pointer-events-auto"
        onClick={() => handleScrollTo('#about')}
      >
        <span className="text-[10px] uppercase tracking-widest text-warm-silver/60 mb-2">Scroll Down</span>
        <ArrowDown className="w-4 h-4 text-warm-silver/60" />
      </motion.div>
    </section>
  );
}
