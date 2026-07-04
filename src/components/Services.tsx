'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Card from '@/components/ui/Card';
import { Monitor, Target, Cpu, Cloud, BarChart3, Layers } from 'lucide-react';

const services = [
  {
    icon: Monitor,
    title: 'Premium Websites',
    description: 'Immersive digital showcases designed to elevate brand authority. Focuses on editorial layouts, elite typography, and seamless transitions.',
    tech: 'Next.js / GSAP / Lenis / Tailwind',
  },
  {
    icon: Target,
    title: 'Landing Pages',
    description: 'High-conversion interactive pages driven by custom motion flows and visual storytelling that turn visitors into clients.',
    tech: 'React / Framer Motion / CSS',
  },
  {
    icon: Cloud,
    title: 'Full Stack Applications',
    description: 'Custom web platforms with integrated databases, secure user flows, server-side rendering, and low-latency API channels.',
    tech: 'Next.js / Node.js / MongoDB / Firebase',
  },
  {
    icon: Cpu,
    title: 'SaaS Platforms',
    description: 'Scalable subscription software engines built with clean modular architecture, payment processing pipelines, and resilient hosting setups.',
    tech: 'React / Next.js / Express / Stripe / Node',
  },
  {
    icon: BarChart3,
    title: 'Interactive Dashboards',
    description: 'Elegant data visualization boards mapping complex real-time metrics onto clean, lightning-fast graphic panels and grids.',
    tech: 'TypeScript / Tailwind / Recharts / Rest APIs',
  },
  {
    icon: Layers,
    title: 'UI Engineering',
    description: 'Creative coding for complex UI components. Bespoke interactive animations, advanced layouts, and optimized web performance.',
    tech: 'GSAP / Custom WebGL Canvas / Framer Motion',
  },
];

export default function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <section
      id="services"
      className="relative w-full py-24 md:py-32 bg-rich-black px-6 md:px-12 border-t border-soft-white/5"
    >
      {/* Background Lighting Detail */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-graphite/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <span className="text-[10px] md:text-xs uppercase tracking-widest text-metallic-gold mb-4 font-semibold block">
            02 / WHAT WE BUILD
          </span>
          <h2 className="text-3xl md:text-5xl font-light text-soft-white tracking-tight leading-tight">
            Digital systems designed for <br />
            <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-soft-white to-metallic-gold">
              impact and speed.
            </span>
          </h2>
          <p className="text-warm-silver text-sm md:text-base font-light mt-6 max-w-xl leading-relaxed">
            We reject standard UI templates. Every product is engineered from scratch, prioritizing raw performance, accessible code, and polished aesthetics.
          </p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {services.map((svc, index) => {
            const Icon = svc.icon;
            return (
              <motion.div key={svc.title} variants={cardVariants}>
                <Card className="h-full flex flex-col justify-between">
                  <div className="flex flex-col space-y-4">
                    {/* Icon container */}
                    <div className="w-12 h-12 rounded-xl bg-graphite/40 border border-soft-white/5 flex items-center justify-center text-warm-silver group-hover:text-metallic-gold group-hover:border-metallic-gold/30 transition-all duration-500 shadow-inner">
                      <Icon className="w-5 h-5 transition-transform duration-500 group-hover:scale-110" />
                    </div>
                    
                    {/* Title */}
                    <h3 className="text-xl font-normal text-soft-white tracking-wide mt-2">
                      {svc.title}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-sm text-warm-silver/80 font-light leading-relaxed">
                      {svc.description}
                    </p>
                  </div>

                  {/* Tech specs footer */}
                  <div className="border-t border-soft-white/5 pt-6 mt-8">
                    <span className="text-[9px] uppercase tracking-widest text-metallic-gold/80 font-mono block">
                      Core Stack
                    </span>
                    <span className="text-xs text-warm-silver/60 font-mono mt-1 block">
                      {svc.tech}
                    </span>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
