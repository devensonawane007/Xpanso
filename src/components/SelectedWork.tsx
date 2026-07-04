'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Layers, Box, BarChart, ArrowRight } from 'lucide-react';

const projects = [
  {
    id: '01',
    title: 'SYSTEMA // COMPOSABLE PLATFORM',
    desc: 'High-throughput dashboard connecting stateless APIs to custom WebGL charts. Built for extreme telemetry and real-time operations.',
    icon: Box,
    tech: ['Next.js', 'Go', 'Kubernetes', 'Three.js'],
    coords: 'LAT 55.6761 / LON 12.5683',
  },
  {
    id: '02',
    title: 'AETHER // LUXURY SHOWCASE',
    desc: 'An immersive editorial digital showroom featuring smooth page layering, WebGL particle shaders, and advanced cursor physics.',
    icon: Layers,
    tech: ['React', 'GSAP', 'WebGL Shaders', 'Lenis'],
    coords: 'LAT 40.7128 / LON -74.0060',
  },
  {
    id: '03',
    title: 'CHRONOS // DATA ENGINE',
    desc: 'A low-latency database management layout displaying microsecond write telemetry via high-density vector visual grids.',
    icon: BarChart,
    tech: ['TypeScript', 'Rust', 'WebAssembly', 'PostgreSQL'],
    coords: 'LAT 37.7749 / LON -122.4194',
  },
];

export default function SelectedWork() {
  const targetRef = useRef<HTMLDivElement>(null);

  // Track scroll of the entire container height to translate items horizontally
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 20,
    restDelta: 0.001,
  });

  // Map scroll progress to horizontal translation (X axis)
  // Translate from 0% (first item) to -60% (last item)
  const xTranslate = useTransform(smoothProgress, [0, 1], ['0%', '-58%']);

  return (
    <div ref={targetRef} className="relative h-[250vh] bg-rich-black">
      {/* Sticky Screen Viewport */}
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden">
        
        {/* Ambient Grid overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(26,26,26,0.3)_0%,transparent_60%)] pointer-events-none" />

        {/* Motion Row Wrapper */}
        <motion.div
          style={{ x: xTranslate }}
          className="flex items-center space-x-12 md:space-x-16 px-6 md:px-24"
        >
          {/* 01 Intro Slide */}
          <div className="w-[85vw] md:w-[480px] shrink-0 flex flex-col justify-center space-y-6">
            <span className="text-[10px] md:text-xs uppercase tracking-widest text-metallic-gold font-semibold">
              04 / SELECTED WORK
            </span>
            <h2 className="text-4xl md:text-5xl font-light text-soft-white tracking-tight leading-tight">
              A blueprint <br />
              of what we build.
            </h2>
            <p className="text-warm-silver text-sm leading-relaxed font-light max-w-sm">
              We reject standard placeholder cards. We demonstrate our UI capabilities through custom vector wireframes and interaction systems. Scroll horizontally to view our active pipeline blueprints.
            </p>
            <div className="flex items-center space-x-3 text-metallic-gold text-xs uppercase tracking-widest font-mono font-bold pt-4 animate-pulse">
              <span>Scroll down to slide</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>

          {/* Project Blueprints */}
          {projects.map((proj) => {
            const Icon = proj.icon;
            return (
              <div
                key={proj.id}
                className="group relative w-[85vw] md:w-[580px] h-[450px] shrink-0 rounded-2xl bg-graphite/10 border border-soft-white/5 p-8 md:p-10 flex flex-col justify-between overflow-hidden backdrop-blur-sm"
              >
                {/* Tech Blueprint Background Grid */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.003)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.003)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
                
                {/* Neon-Gold accent light */}
                <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-metallic-gold/5 rounded-full blur-[50px] pointer-events-none group-hover:bg-metallic-gold/10 transition-colors duration-500" />
                
                {/* Header section */}
                <div className="flex justify-between items-start z-10">
                  <div className="flex flex-col space-y-1">
                    <span className="text-[10px] text-metallic-gold font-mono tracking-widest uppercase">
                      PROJECT BLUEPRINT #{proj.id}
                    </span>
                    <span className="text-[9px] text-warm-silver/40 font-mono tracking-wider">
                      {proj.coords}
                    </span>
                  </div>

                  <div className="inline-flex items-center space-x-2 border border-metallic-gold/25 bg-graphite/80 px-3 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-metallic-gold animate-ping" />
                    <span className="text-[9px] uppercase tracking-wider text-soft-white font-mono">
                      Coming Soon
                    </span>
                  </div>
                </div>

                {/* Preview Frame: Interactive Blueprint wireframe sketch */}
                <div className="relative w-full h-[180px] bg-rich-black/50 border border-soft-white/5 rounded-xl flex items-center justify-center overflow-hidden my-4 group-hover:border-metallic-gold/15 transition-colors duration-500">
                  
                  {/* Scope target visual */}
                  <div className="absolute w-6 h-6 border border-soft-white/10 rounded-full" />
                  <div className="absolute w-12 h-12 border border-dashed border-soft-white/5 rounded-full animate-[spin_40s_linear_infinite]" />
                  <div className="absolute w-24 h-24 border border-dashed border-metallic-gold/5 rounded-full animate-[spin_20s_linear_infinite]" />

                  {/* Diagonal math lines */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-[0.06] group-hover:opacity-10 transition-opacity duration-500">
                    <div className="w-full h-[1px] bg-soft-white rotate-12 absolute" />
                    <div className="w-full h-[1px] bg-soft-white -rotate-12 absolute" />
                    <div className="h-full w-[1px] bg-soft-white absolute" />
                  </div>

                  {/* Centered Graphic Icon */}
                  <div className="w-14 h-14 rounded-full bg-graphite/40 border border-soft-white/10 flex items-center justify-center text-warm-silver group-hover:text-metallic-gold group-hover:border-metallic-gold/30 group-hover:scale-105 transition-all duration-500 relative z-10 shadow-lg">
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Wireframe coordinates stamp */}
                  <div className="absolute bottom-2 left-3 text-[8px] text-warm-silver/30 font-mono tracking-widest uppercase">
                    SYSTEM READY // XP_SEC_0{proj.id}
                  </div>
                </div>

                {/* Info and tags footer */}
                <div className="space-y-4 z-10">
                  <div>
                    <h3 className="text-lg md:text-xl font-normal text-soft-white tracking-wide">
                      {proj.title}
                    </h3>
                    <p className="text-xs text-warm-silver/70 font-light mt-1.5 leading-relaxed">
                      {proj.desc}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 border-t border-soft-white/5 pt-4">
                    {proj.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[9px] font-mono uppercase tracking-widest text-warm-silver/60 bg-graphite/40 px-2 py-0.5 rounded border border-soft-white/5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}

          {/* End spacer for smooth horizontal layout */}
          <div className="w-[10vw] shrink-0" />
        </motion.div>
      </div>
    </div>
  );
}
