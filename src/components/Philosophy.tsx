'use client';

import React from 'react';
import { motion } from 'framer-motion';

const principles = [
  {
    num: '01',
    title: 'Uncompromised Performance',
    description: 'We believe speed is the ultimate UX metric. Every bundle is optimized, assets are compressed, and canvas renders are fine-tuned to ensure seamless 60fps interaction on any CPU.',
  },
  {
    num: '02',
    title: 'Accessible by Design',
    description: 'Bespoke design is meaningless if it excludes users. We build with strict semantic HTML structure and keyboard compatibility, adhering closely to Web Content Accessibility Guidelines (WCAG).',
  },
  {
    num: '03',
    title: 'Architectural Scalability',
    description: 'Our backend designs are stateless, modular, and decoupled. We structure APIs and databases to scale gracefully under traffic surges, making expansions clean and predictable.',
  },
  {
    num: '04',
    title: 'Cinematic Motion & Physics',
    description: 'Animation must have intent. We use motion to establish hierarchy, guide user focus, and provide tactile micro-feedback, rather than just adding superficial styling.',
  },
  {
    num: '05',
    title: 'Clean & Legible Codebases',
    description: 'We write code that developers love to inherit. Our structure is highly modular, typed, and well-documented. Clean code reduces technical debt and accelerates feature releases.',
  },
  {
    num: '06',
    title: 'Responsive Craftsmanship',
    description: 'A premium layout must look impeccable on any size screen. We structure fluid grids and responsive spacing to preserve design beauty across mobile, tablet, and 4K viewports.',
  },
];

export default function Philosophy() {
  return (
    <section
      id="philosophy"
      className="relative w-full py-24 md:py-36 bg-rich-black px-6 md:px-12 border-t border-soft-white/5"
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">
        
        {/* Left Column: Sticky Editorial Branding */}
        <div className="w-full lg:w-[40%] flex flex-col justify-start">
          <div className="lg:sticky lg:top-32 space-y-8">
            <span className="text-[10px] md:text-xs uppercase tracking-widest text-metallic-gold font-semibold block">
              03 / PHILOSOPHY
            </span>
            <h2 className="text-4xl md:text-6xl font-light text-soft-white tracking-tight leading-[1.05]">
              Designed with intent.<br />
              <span className="font-normal italic text-transparent bg-clip-text bg-gradient-to-r from-soft-white via-metallic-gold to-warm-silver">
                Built to scale.
              </span>
            </h2>
            <p className="text-warm-silver text-sm md:text-base font-light leading-relaxed max-w-sm">
              We approach web engineering like fine architecture. We align pixels with structural integrity, ensuring that what looks gorgeous on the surface is robust and performant at its core.
            </p>
            
            {/* Visual separator line typical of editorial design */}
            <div className="w-32 h-[1px] bg-metallic-gold/30 pt-0.5" />
            
            <div className="hidden lg:flex flex-col space-y-1 text-[11px] font-mono tracking-widest uppercase text-warm-silver/40">
              <span>XPANSO CODER DUO</span>
              <span>COPENHAGEN & GLOBAL</span>
            </div>
          </div>
        </div>

        {/* Right Column: Principles Stack */}
        <div className="w-full lg:w-[60%] flex flex-col space-y-12 md:space-y-16">
          {principles.map((prp, index) => (
            <motion.div
              key={prp.num}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
              className="group flex flex-col md:flex-row gap-6 md:gap-12 pb-12 border-b border-soft-white/5 last:border-b-0"
            >
              {/* Large Number Indicator */}
              <div className="text-3xl md:text-4xl font-serif text-metallic-gold/60 font-semibold tracking-wider group-hover:text-metallic-gold transition-colors duration-300 md:w-16">
                {prp.num}
              </div>

              {/* Principle Text */}
              <div className="flex-1 space-y-3">
                <h3 className="text-xl md:text-2xl font-light text-soft-white tracking-wide group-hover:pl-1 transition-all duration-300">
                  {prp.title}
                </h3>
                <p className="text-warm-silver text-sm leading-relaxed font-light">
                  {prp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
