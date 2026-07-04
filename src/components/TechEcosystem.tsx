'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const techStack = [
  { name: 'Next.js', type: 'Framework', core: true, duration: 6, delay: 0 },
  { name: 'React', type: 'Library', core: true, duration: 7, delay: 0.5 },
  { name: 'Node.js', type: 'Runtime', core: true, duration: 8, delay: 1 },
  { name: 'Express', type: 'Server', core: false, duration: 6.5, delay: 1.5 },
  { name: 'MongoDB', type: 'Database', core: false, duration: 7.5, delay: 0.2 },
  { name: 'Firebase', type: 'Backend', core: false, duration: 8.5, delay: 0.8 },
  { name: 'Tailwind CSS', type: 'Styling', core: true, duration: 6.8, delay: 1.2 },
  { name: 'TypeScript', type: 'Language', core: true, duration: 7.2, delay: 0.4 },
  { name: 'GSAP', type: 'Animation', core: true, duration: 8.2, delay: 0.6 },
  { name: 'Framer Motion', type: 'Animation', core: true, duration: 6.3, delay: 1.4 },
  { name: 'Git', type: 'VCS', core: false, duration: 7.8, delay: 0.3 },
  { name: 'GraphQL', type: 'API Query', core: false, duration: 8.4, delay: 0.9 },
];

export default function TechEcosystem() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section
      id="tech"
      className="relative w-full py-24 md:py-32 bg-rich-black px-6 md:px-12 border-t border-soft-white/5 overflow-hidden"
    >
      {/* Background Lighting Detail */}
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-graphite/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <span className="text-[10px] md:text-xs uppercase tracking-widest text-metallic-gold mb-4 font-semibold block">
            05 / TECHNOLOGY
          </span>
          <h2 className="text-3xl md:text-5xl font-light text-soft-white tracking-tight leading-tight">
            Our engineering <br />
            <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-soft-white to-metallic-gold">
              ecosystem.
            </span>
          </h2>
          <p className="text-warm-silver text-sm md:text-base font-light mt-6 max-w-xl leading-relaxed">
            We work with the most robust, high-performance web frameworks and animation environments to construct stable platforms with elegant visual aesthetics.
          </p>
        </div>

        {/* Floating tech ecosystem container */}
        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative w-full min-h-[400px] md:min-h-[500px] border border-soft-white/5 bg-graphite/10 rounded-3xl p-8 md:p-12 overflow-hidden flex items-center justify-center cursor-default"
        >
          {/* Internal tech grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 w-full relative z-10">
            {techStack.map((tech) => (
              <TechNode
                key={tech.name}
                tech={tech}
                parentMousePos={mousePos}
                parentHovered={isHovered}
                containerRef={containerRef}
              />
            ))}
          </div>

          {/* Grid visual stamps */}
          <div className="absolute top-4 left-6 text-[8px] text-warm-silver/20 font-mono tracking-widest uppercase pointer-events-none select-none">
            STACK INTELLIGENCE NETWORK // RUNNING ACTIVE_CORE
          </div>
          <div className="absolute bottom-4 right-6 text-[8px] text-warm-silver/20 font-mono tracking-widest uppercase pointer-events-none select-none">
            XPANSO LABS v1.0.4 // PRECISION_MODE
          </div>
        </div>

      </div>
    </section>
  );
}

// Interactive tech node with mouse repulsion and floating physics
interface TechNodeProps {
  tech: typeof techStack[0];
  parentMousePos: { x: number; y: number };
  parentHovered: boolean;
  containerRef: React.RefObject<HTMLDivElement | null>;
}

function TechNode({ tech, parentMousePos, parentHovered, containerRef }: TechNodeProps) {
  const nodeRef = useRef<HTMLDivElement>(null);
  
  // Calculate relative mouse offset and repulsion translation
  let rx = 0;
  let ry = 0;

  if (parentHovered && nodeRef.current && containerRef.current) {
    const rect = nodeRef.current.getBoundingClientRect();
    const parentRect = containerRef.current.getBoundingClientRect();

    // Node center coords relative to container
    const nodeCenterX = rect.left - parentRect.left + rect.width / 2;
    const nodeCenterY = rect.top - parentRect.top + rect.height / 2;

    const dx = nodeCenterX - parentMousePos.x;
    const dy = nodeCenterY - parentMousePos.y;
    const distance = Math.hypot(dx, dy);

    // If mouse is near node, push it away slightly
    const activeRadius = 180;
    if (distance < activeRadius) {
      const power = (activeRadius - distance) / activeRadius; // 0 to 1
      const repelDistance = power * 22; // push strength in pixels
      rx = (dx / (distance || 1)) * repelDistance;
      ry = (dy / (distance || 1)) * repelDistance;
    }
  }

  return (
    <motion.div
      ref={nodeRef}
      // Combine base floating animation cycle with mouse repulsion coordinates
      animate={{
        x: rx,
        y: [ry, ry - 8, ry],
      }}
      transition={{
        x: { type: 'spring', stiffness: 120, damping: 18 },
        y: {
          repeat: Infinity,
          duration: tech.duration,
          delay: tech.delay,
          ease: 'easeInOut',
        },
      }}
      className={`group relative p-5 rounded-2xl border bg-graphite/40 backdrop-blur-md flex flex-col justify-between h-[110px] md:h-[130px] transition-all duration-300 hover:scale-102 hover:border-metallic-gold/30 shadow-md ${
        tech.core ? 'border-soft-white/10' : 'border-soft-white/5'
      }`}
    >
      <div>
        <div className="flex justify-between items-center">
          <span className="text-xs md:text-sm font-normal text-soft-white tracking-wide">
            {tech.name}
          </span>
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              tech.core ? 'bg-metallic-gold' : 'bg-warm-silver/40'
            }`}
          />
        </div>
        <span className="text-[10px] text-warm-silver/50 tracking-wider mt-1 block uppercase">
          {tech.type}
        </span>
      </div>

      <div className="border-t border-soft-white/5 pt-3 mt-4 flex items-center justify-between text-[9px] font-mono tracking-widest text-warm-silver/40 uppercase">
        <span>STATUS</span>
        <span className="text-metallic-gold/80 font-bold group-hover:text-metallic-gold transition-colors duration-300">
          PROD_READY
        </span>
      </div>
    </motion.div>
  );
}
