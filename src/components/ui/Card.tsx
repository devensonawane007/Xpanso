'use client';

import React from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export default function Card({ children, className = '' }: CardProps) {
  // Motion values for high-performance cursor tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const { currentTarget, clientX, clientY } = e;
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`group relative rounded-2xl border border-soft-white/5 bg-graphite/20 backdrop-blur-md p-8 overflow-hidden transition-all duration-500 hover:border-metallic-gold/30 hover:bg-graphite/35 ${className}`}
    >
      {/* Light spotlight effect following the cursor */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              300px circle at ${mouseX}px ${mouseY}px,
              rgba(212, 175, 55, 0.08),
              transparent 80%
            )
          `,
        }}
      />
      
      {/* Structural layout corners */}
      <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-soft-white/10 group-hover:border-metallic-gold/30 transition-colors duration-500" />
      <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-soft-white/10 group-hover:border-metallic-gold/30 transition-colors duration-500" />

      {/* Card Content */}
      <div className="relative z-10 flex flex-col h-full justify-between">
        {children}
      </div>
    </div>
  );
}
