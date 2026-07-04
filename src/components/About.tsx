'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll progress of the entire section height
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Smooth springs for scroll transitions
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    restDelta: 0.001,
  });

  // 1. Philosophy Text Animations
  const philosophyY = useTransform(smoothProgress, [0, 0.25], [0, -100]);
  const philosophyOpacity = useTransform(smoothProgress, [0, 0.2], [1, 0]);

  // 2. Profile Cards Slide-in & Merge Coordinates
  // Left card (Frontend) translates from left to center
  const leftCardX = useTransform(
    smoothProgress,
    [0.15, 0.5, 0.65],
    ['-50vw', '-10px', '0px']
  );
  // Right card (Backend) translates from right to center
  const rightCardX = useTransform(
    smoothProgress,
    [0.15, 0.5, 0.65],
    ['50vw', '10px', '0px']
  );

  // Cards opacity: fade in as philosophy fades out
  const cardsOpacity = useTransform(smoothProgress, [0.15, 0.3], [0, 1]);

  // Individual cards scale and rotation to add a organic landing feel
  const leftCardRotate = useTransform(smoothProgress, [0.2, 0.5], [-8, 0]);
  const rightCardRotate = useTransform(smoothProgress, [0.2, 0.5], [8, 0]);

  // Merge phase: at progress 0.55-0.7, individual card details fade, single card emerges
  const individualDetailsOpacity = useTransform(smoothProgress, [0.5, 0.62], [1, 0]);
  const mergedCardOpacity = useTransform(smoothProgress, [0.58, 0.72], [0, 1]);
  const mergedCardScale = useTransform(smoothProgress, [0.58, 0.72], [0.95, 1.02]);

  // Border shimmer color during overlap
  const leftBorderColor = useTransform(
    smoothProgress,
    [0.45, 0.6],
    ['rgba(212, 175, 55, 0.1)', 'rgba(212, 175, 55, 0.8)']
  );
  const rightBorderColor = useTransform(
    smoothProgress,
    [0.45, 0.6],
    ['rgba(207, 207, 207, 0.1)', 'rgba(212, 175, 55, 0.8)']
  );

  return (
    <section
      ref={containerRef}
      id="about"
      className="relative h-[240vh] bg-rich-black w-full"
    >
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center items-center overflow-hidden px-6 md:px-12">
        
        {/* Background Subtle Gradient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-graphite/30 rounded-full blur-[140px] pointer-events-none" />

        {/* Phase 1: Studio Philosophy */}
        <motion.div
          style={{ y: philosophyY, opacity: philosophyOpacity }}
          className="absolute max-w-4xl text-center flex flex-col items-center pointer-events-none"
        >
          <span className="text-[10px] md:text-xs uppercase tracking-widest text-metallic-gold mb-6 font-semibold">
            01 / WHO WE ARE
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-light text-soft-white tracking-tight mb-8 leading-tight">
            An elite creative studio <br />
            for digital craftsmanship.
          </h2>
          <p className="text-warm-silver text-sm md:text-base lg:text-lg leading-relaxed max-w-2xl font-light">
            XPANSO is built on the belief that software should be both a visual masterpiece and an engineering marvel. We bridge the gap between design and development, treating code as an art form.
          </p>
        </motion.div>

        {/* Phase 2 & 3: Founder Cards and Merge */}
        <motion.div
          style={{ opacity: cardsOpacity }}
          className="relative w-full max-w-5xl flex flex-col justify-center items-center h-[500px]"
        >
          {/* Card Container for Left/Right Splitting */}
          <div className="relative w-full flex flex-col md:flex-row justify-center items-center gap-6 md:gap-0">
            
            {/* Founder 1: Frontend (Left Card) */}
            <motion.div
              style={{
                x: leftCardX,
                rotate: leftCardRotate,
                borderColor: leftBorderColor,
              }}
              className="w-[90%] sm:w-[350px] h-[450px] p-8 rounded-2xl bg-graphite/40 border border-soft-white/5 backdrop-blur-md flex flex-col justify-between md:absolute md:right-[52%] shadow-2xl overflow-hidden"
            >
              {/* Card Corner Accents */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-metallic-gold/30" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-metallic-gold/30" />

              <motion.div style={{ opacity: individualDetailsOpacity }} className="h-full flex flex-col justify-between">
                <div>
                  <span className="text-[10px] tracking-widest text-metallic-gold uppercase font-mono block mb-2">
                    FOUNDER // DESIGN ENGINEER
                  </span>
                  <h3 className="text-3xl font-extralight text-soft-white tracking-wide mt-2">
                    Creative
                  </h3>
                  <p className="text-xs text-warm-silver/60 tracking-wider mt-1 uppercase font-mono">
                    Focus: Frontend
                  </p>
                </div>
                
                <div className="space-y-4">
                  <div className="border-t border-soft-white/5 pt-4">
                    <span className="text-[10px] text-warm-silver/40 uppercase tracking-widest block font-mono">
                      Specializations
                    </span>
                    <ul className="text-sm text-soft-white/90 space-y-1.5 mt-2 font-light">
                      <li>• Webpack / UI Engineering</li>
                      <li>• Motion & Interaction Design</li>
                      <li>• GSAP & ThreeJS Canvas</li>
                      <li>• High-Fidelity Prototyping</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Founder 2: Backend (Right Card) */}
            <motion.div
              style={{
                x: rightCardX,
                rotate: rightCardRotate,
                borderColor: rightBorderColor,
              }}
              className="w-[90%] sm:w-[350px] h-[450px] p-8 rounded-2xl bg-graphite/40 border border-soft-white/5 backdrop-blur-md flex flex-col justify-between md:absolute md:left-[52%] shadow-2xl overflow-hidden"
            >
              {/* Card Corner Accents */}
              <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-warm-silver/30" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-warm-silver/30" />

              <motion.div style={{ opacity: individualDetailsOpacity }} className="h-full flex flex-col justify-between">
                <div>
                  <span className="text-[10px] tracking-widest text-warm-silver uppercase font-mono block mb-2">
                    FOUNDER // ARCHITECT
                  </span>
                  <h3 className="text-3xl font-extralight text-soft-white tracking-wide mt-2">
                    Engineering
                  </h3>
                  <p className="text-xs text-warm-silver/60 tracking-wider mt-1 uppercase font-mono">
                    Focus: Infrastructure
                  </p>
                </div>
                
                <div className="space-y-4">
                  <div className="border-t border-soft-white/5 pt-4">
                    <span className="text-[10px] text-warm-silver/40 uppercase tracking-widest block font-mono">
                      Specializations
                    </span>
                    <ul className="text-sm text-soft-white/90 space-y-1.5 mt-2 font-light">
                      <li>• Cloud Architecture & APIs</li>
                      <li>• Scalable Distributed Systems</li>
                      <li>• Performance Optimization</li>
                      <li>• Secure Authentication & Data</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Combined/Merged Studio Card overlay */}
            <motion.div
              style={{
                opacity: mergedCardOpacity,
                scale: mergedCardScale,
              }}
              className="w-[90%] sm:w-[480px] h-[450px] p-10 rounded-2xl bg-graphite/60 border border-metallic-gold/45 backdrop-blur-xl flex flex-col justify-between absolute z-10 shadow-[0_0_50px_rgba(212,175,55,0.1)] pointer-events-auto"
            >
              {/* Dynamic glowing core lines */}
              <div className="absolute inset-0 bg-gradient-to-tr from-metallic-gold/5 via-transparent to-soft-white/5 pointer-events-none" />
              
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-metallic-gold" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-metallic-gold" />

              <div>
                <div className="flex justify-between items-start">
                  <span className="text-[11px] tracking-widest text-metallic-gold uppercase font-semibold font-mono">
                    XPANSO STUDIO // UNIFIED SYSTEM
                  </span>
                  <span className="text-xs text-warm-silver font-mono border border-soft-white/10 px-2 py-0.5 rounded">
                    EST. 2026
                  </span>
                </div>
                <h3 className="text-4xl font-light text-soft-white tracking-wider mt-4 leading-none">
                  Creative Engineering
                </h3>
                <p className="text-sm text-warm-silver font-light mt-3 leading-relaxed">
                  Design and architecture combined. We build premium applications that scale limitlessly and feel organic. Collaborating at the intersection of visuals and performance.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-soft-white/10 pt-6">
                <div>
                  <span className="text-[10px] text-metallic-gold uppercase tracking-widest font-mono block">
                    UI & Interaction
                  </span>
                  <p className="text-xs text-warm-silver mt-1.5 font-light">
                    GSAP, WebGL, Tailwind, TypeScript, Framer Motion
                  </p>
                </div>
                <div>
                  <span className="text-[10px] text-metallic-gold uppercase tracking-widest font-mono block">
                    Backend & Cloud
                  </span>
                  <p className="text-xs text-warm-silver mt-1.5 font-light">
                    Next.js Server, Firebase, Node, Mongo, Secure Auth
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </motion.div>

        {/* Dynamic scroll progress indicator bar */}
        <div className="absolute bottom-12 w-48 h-[2px] bg-soft-white/5 rounded-full overflow-hidden">
          <motion.div
            style={{ scaleX: smoothProgress }}
            className="h-full w-full bg-metallic-gold origin-left"
          />
        </div>
      </div>
    </section>
  );
}
