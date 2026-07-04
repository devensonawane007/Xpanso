'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

interface TextParticle {
  x: number; // current x
  y: number; // current y
  starX: number; // float start coordinate x
  starY: number; // float start coordinate y
  tx: number; // target wordmark x
  ty: number; // target wordmark y
  vx: number; // float speed x
  vy: number; // float speed y
  size: number;
  color: string;
  shimmerOffset: number;
}

export default function Finale() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [textAssembled, setTextAssembled] = useState(false);

  // Track scroll position of the finale section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 22,
  });

  // Fade in final typography message near the end of scroll assembly
  const finalMsgOpacity = useTransform(smoothProgress, [0.75, 0.95], [0, 1]);
  const finalMsgY = useTransform(smoothProgress, [0.75, 0.95], [20, 0]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: TextParticle[] = [];
    let isMobile = false;

    // Handle Resize
    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
      isMobile = window.innerWidth < 768;
      initWordmarkParticles();
    };

    // Text Rasterization & Particle Init
    const initWordmarkParticles = () => {
      if (!canvas) return;
      particles = [];

      // Create offscreen canvas to render text "XPANSO" and fetch pixels
      const tempCanvas = document.createElement('canvas');
      const tempCtx = tempCanvas.getContext('2d');
      if (!tempCtx) return;

      const scaleFactor = isMobile ? 0.6 : 1.0;
      tempCanvas.width = 650 * scaleFactor;
      tempCanvas.height = 160 * scaleFactor;

      // Draw wordmark in offscreen canvas
      tempCtx.fillStyle = 'white';
      tempCtx.font = `900 ${85 * scaleFactor}px system-ui, -apple-system, sans-serif`;
      tempCtx.textBaseline = 'middle';
      tempCtx.textAlign = 'center';
      tempCtx.letterSpacing = '8px';
      tempCtx.fillText('XPANSO', tempCanvas.width / 2, tempCanvas.height / 2);

      const imgData = tempCtx.getImageData(0, 0, tempCanvas.width, tempCanvas.height);
      const data = imgData.data;

      // Scan offscreen pixel grids (staggered step to prevent massive CPU overhead)
      const step = isMobile ? 3 : 4;
      const targets: { tx: number; ty: number }[] = [];

      for (let y = 0; y < tempCanvas.height; y += step) {
        for (let x = 0; x < tempCanvas.width; x += step) {
          const alphaIndex = (y * tempCanvas.width + x) * 4 + 3;
          if (data[alphaIndex] > 120) {
            targets.push({
              tx: x - tempCanvas.width / 2,
              ty: y - tempCanvas.height / 2,
            });
          }
        }
      }

      // Populate particles
      particles = targets.map((t) => {
        // Random floating start coordinates
        const starX = (Math.random() - 0.5) * canvas.width * 0.9;
        const starY = (Math.random() - 0.5) * canvas.height * 0.9;
        const colorRand = Math.random();

        let color = '#F5F5F5'; // Soft White
        if (colorRand > 0.88) {
          color = '#D4AF37'; // Gold Highlight
        } else if (colorRand > 0.7) {
          color = '#CFCFCF'; // Warm Silver
        }

        return {
          x: starX,
          y: starY,
          starX,
          starY,
          tx: t.tx,
          ty: t.ty,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          size: Math.random() * 1.5 + 0.4,
          color,
          shimmerOffset: Math.random() * Math.PI * 2,
        };
      });
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    let time = 0;

    // Render loop
    const render = () => {
      time += 0.015;
      ctx.fillStyle = '#080808';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2 - (isMobile ? 40 : 60); // Offset upwards to make space for subtitle text

      // Read current scroll percentage (0 to 1)
      const progress = smoothProgress.get();
      if (progress > 0.9) {
        setTextAssembled(true);
      } else {
        setTextAssembled(false);
      }

      // Draw Particles
      particles.forEach((p) => {
        // Float drift coords (starfield state)
        p.starX += p.vx;
        p.starY += p.vy;

        // Keep stars within border limits
        if (Math.abs(p.starX) > canvas.width / 2) p.vx *= -1;
        if (Math.abs(p.starY) > canvas.height / 2) p.vy *= -1;

        // Wordmark destination coords
        const targetX = p.tx;
        const targetY = p.ty;

        // Interpolate between drifting star coordinates and text assembly coordinates based on scroll progress
        // Use smooth easing on assembly factor
        const easeProgress = Math.pow(progress, 2.5); // Staggered delay for linear assembly feel
        const finalX = centerX + p.starX * (1 - easeProgress) + targetX * easeProgress;
        const finalY = centerY + p.starY * (1 - easeProgress) + targetY * easeProgress;

        // Shimmer opacity calculations
        const shimmer = Math.sin(time + p.shimmerOffset) * 0.35 + 0.65;

        ctx.beginPath();
        ctx.arc(finalX, finalY, p.size * (progress > 0.8 ? 1.05 : 1), 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = shimmer;
        ctx.fill();
      });

      // Ambient background glow once assembled
      if (progress > 0.7) {
        const glowAlpha = (progress - 0.7) * 3 * 0.04; // scale up to 0.04 opacity
        const glow = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, isMobile ? 150 : 250);
        glow.addColorStop(0, `rgba(212, 175, 55, ${glowAlpha})`);
        glow.addColorStop(0.5, 'rgba(8, 8, 8, 0)');
        glow.addColorStop(1, 'transparent');
        ctx.fillStyle = glow;
        ctx.globalAlpha = 1.0;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      ctx.globalAlpha = 1.0;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [smoothProgress]);

  return (
    <section
      ref={containerRef}
      id="finale"
      className="relative w-full h-[200vh] bg-rich-black overflow-hidden flex flex-col justify-end"
    >
      {/* Sticky Canvas viewport */}
      <div className="sticky bottom-0 h-screen w-full flex flex-col justify-center items-center">
        
        {/* Canvas Display */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

        {/* Text messaging block */}
        <motion.div
          style={{ opacity: finalMsgOpacity, y: finalMsgY }}
          className="relative z-10 text-center select-none max-w-xl px-6 pointer-events-none mt-40 md:mt-52"
        >
          <span className="text-[10px] md:text-xs uppercase tracking-widest text-metallic-gold font-mono font-semibold block mb-4">
            XPANSO STUDIO
          </span>
          <h2 className="text-2xl md:text-3xl font-light text-soft-white tracking-wide leading-relaxed">
            Engineered with Precision.<br />
            Designed to Leave an Impression.
          </h2>
          
          <div className="mt-8 flex justify-center space-x-1.5 text-[8px] font-mono tracking-widest uppercase text-warm-silver/40">
            <span>© 2026 XPANSO</span>
            <span>•</span>
            <span>ALL RIGHTS RESERVED</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
