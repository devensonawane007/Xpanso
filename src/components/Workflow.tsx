'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

const phases = [
  {
    phase: 'PHASE 01',
    title: 'Discovery',
    desc: 'Deep-dive alignment calls. We define your goals, inspect the target audience, map high-level architecture paths, and set strict performance goals.',
  },
  {
    phase: 'PHASE 02',
    title: 'Research',
    desc: 'Analysis of competitors and modern design benchmarks. We outline structural hierarchies, explore user experience paths, and select the optimal tech stack.',
  },
  {
    phase: 'PHASE 03',
    title: 'Design',
    desc: 'High-fidelity layouts and interactive prototypes. We establish custom color systems, editorial typography rhythm, micro-interactions, and visual layouts.',
  },
  {
    phase: 'PHASE 04',
    title: 'Development',
    desc: 'Precision coding. We build with modular Next.js components, write clean TypeScript types, configure Tailwind tokens, and implement smooth motion triggers.',
  },
  {
    phase: 'PHASE 05',
    title: 'Optimization',
    desc: 'Polishing phases. We optimize media assets, set up clean metadata for SEO, run Lighthouse tests, verify accessibility compliance, and debug edge-cases.',
  },
  {
    phase: 'PHASE 06',
    title: 'Launch',
    desc: 'Deployment to high-performance cloud networks. We set up SSL certs, configure fast CDN caching, and hand over clean documentation for future expansions.',
  },
];

export default function Workflow() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll progress of the section to draw the gold timeline
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const smoothScaleY = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 20,
  });

  return (
    <section
      ref={containerRef}
      id="workflow"
      className="relative w-full py-24 md:py-36 bg-rich-black px-6 md:px-12 border-t border-soft-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-20 md:mb-32 text-center md:text-left">
          <span className="text-[10px] md:text-xs uppercase tracking-widest text-metallic-gold mb-4 font-semibold block">
            04 / WORKFLOW
          </span>
          <h2 className="text-3xl md:text-5xl font-light text-soft-white tracking-tight leading-tight">
            How we translate ideas <br />
            <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-soft-white to-metallic-gold">
              into digital assets.
            </span>
          </h2>
          <p className="text-warm-silver text-sm md:text-base font-light mt-6 max-w-xl leading-relaxed">
            Our pipeline is structured for efficiency, transparency, and high quality. We work step-by-step to build a product that perfectly aligns with your brand.
          </p>
        </div>

        {/* Timeline container */}
        <div className="relative w-full flex flex-col items-center">
          
          {/* Vertical central timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-soft-white/10 -translate-x-1/2" />
          
          {/* Active scroll-driven animated gold line overlay */}
          <motion.div
            style={{ scaleY: smoothScaleY }}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-metallic-gold via-metallic-gold to-soft-white origin-top -translate-x-1/2"
          />

          {/* Timeline Phases */}
          <div className="w-full space-y-12 md:space-y-24">
            {phases.map((phs, index) => {
              const isEven = index % 2 === 0;
              
              // We'll calculate a scroll offset for each node to light up dynamically
              const nodeThreshold = (index / (phases.length - 1)) * 0.95;
              
              return (
                <div
                  key={phs.title}
                  className="relative w-full flex flex-col md:flex-row items-start md:items-center"
                >
                  {/* Timeline circular node */}
                  <div className="absolute left-4 md:left-1/2 top-2 md:top-auto -translate-x-1/2 z-10 flex items-center justify-center">
                    {/* Inner glowing dot */}
                    <div className="w-3.5 h-3.5 rounded-full border border-metallic-gold/30 bg-rich-black flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-metallic-gold" />
                    </div>
                    
                    {/* Pulsing ring matching scroll status */}
                    <TimelineNodePulse threshold={nodeThreshold} scrollProgress={scrollYProgress} />
                  </div>

                  {/* Layout block */}
                  <div className="w-full flex justify-start md:justify-center pl-10 md:pl-0">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                      className={`w-full md:w-[42%] p-6 md:p-8 rounded-2xl bg-graphite/20 border border-soft-white/5 hover:border-metallic-gold/15 backdrop-blur-sm transition-all duration-300 ${
                        isEven ? 'md:mr-auto md:text-right' : 'md:ml-auto md:text-left'
                      }`}
                    >
                      <span className="text-[10px] font-mono tracking-widest text-metallic-gold uppercase font-bold">
                        {phs.phase}
                      </span>
                      <h3 className="text-lg md:text-xl font-normal text-soft-white mt-1.5 mb-3 tracking-wide">
                        {phs.title}
                      </h3>
                      <p className="text-xs md:text-sm text-warm-silver leading-relaxed font-light">
                        {phs.desc}
                      </p>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
          
        </div>

      </div>
    </section>
  );
}

// Subcomponent to animate node pulse border in sync with scroll progress
function TimelineNodePulse({
  threshold,
  scrollProgress,
}: {
  threshold: number;
  scrollProgress: any;
}) {
  const activeOpacity = useTransform(scrollProgress, [threshold - 0.05, threshold], [0, 1]);
  const activeScale = useTransform(scrollProgress, [threshold - 0.05, threshold], [0.8, 1.4]);

  return (
    <motion.div
      style={{ opacity: activeOpacity, scale: activeScale }}
      className="absolute w-7 h-7 rounded-full border border-metallic-gold/50 pointer-events-none"
      animate={{ scale: [1.3, 1.6, 1.3] }}
      transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
    />
  );
}
