'use client';

import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number; // current x
  y: number; // current y
  z: number; // current z
  ox: number; // original 3D x in sculpture
  oy: number; // original 3D y in sculpture
  oz: number; // original 3D z in sculpture
  color: string;
  size: number;
  shimmerSpeed: number;
  shimmerOffset: number;
  ring: number; // which ring the particle belongs to
}

export default function ParticleSculpture() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const scrollRef = useRef({ y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const particleCount = 450;

    // Handle Resize
    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize Particles in 3D space
    const initParticles = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        let x = 0, y = 0, z = 0;
        let ring = 0;
        let color = '#CFCFCF'; // Warm Silver default
        let size = Math.random() * 1.5 + 0.5;

        // Create 3 concentric rings and a core
        const rand = Math.random();
        if (rand < 0.15) {
          // Inner Core (Gold shimmer)
          const radius = Math.random() * 20;
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(Math.random() * 2 - 1);
          x = radius * Math.sin(phi) * Math.cos(theta);
          y = radius * Math.sin(phi) * Math.sin(theta);
          z = radius * Math.cos(phi);
          color = '#D4AF37'; // Gold core
          size = Math.random() * 2 + 1; // Core particles slightly larger
          ring = 0;
        } else if (rand < 0.45) {
          // Middle Ring (Silver)
          const radius = 70 + Math.random() * 10;
          const theta = Math.random() * Math.PI * 2;
          x = radius * Math.cos(theta);
          y = radius * Math.sin(theta);
          z = (Math.random() - 0.5) * 15;
          color = '#CFCFCF'; // Warm Silver
          ring = 1;
        } else if (rand < 0.75) {
          // Outer Orbiting Ring (Gold-accented)
          const radius = 130 + Math.random() * 15;
          const theta = Math.random() * Math.PI * 2;
          // Rotate ring around X axis
          const rx = radius * Math.cos(theta);
          const ry = radius * Math.sin(theta);
          x = rx;
          y = ry * Math.cos(Math.PI / 4);
          z = ry * Math.sin(Math.PI / 4);
          color = Math.random() > 0.6 ? '#D4AF37' : '#F5F5F5'; // Mixed Gold & Soft White
          ring = 2;
        } else {
          // Outer vertical Ring (Soft White)
          const radius = 180 + Math.random() * 20;
          const theta = Math.random() * Math.PI * 2;
          // Rotate ring around Y axis
          const rz = radius * Math.cos(theta);
          const ry = radius * Math.sin(theta);
          x = rz * Math.sin(-Math.PI / 6);
          y = ry;
          z = rz * Math.cos(-Math.PI / 6);
          color = '#F5F5F5'; // Soft White
          ring = 3;
        }

        particles.push({
          x,
          y,
          z,
          ox: x,
          oy: y,
          oz: z,
          color,
          size,
          shimmerSpeed: 0.02 + Math.random() * 0.04,
          shimmerOffset: Math.random() * Math.PI * 2,
          ring,
        });
      }
    };
    initParticles();

    // Track Mouse
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left - canvas.width / 2;
      const y = e.clientY - rect.top - canvas.height / 2;
      mouseRef.current.targetX = x;
      mouseRef.current.targetY = y;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Track Scroll
    const handleScroll = () => {
      scrollRef.current.y = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll);

    // Physics parameters
    let time = 0;
    const fov = 400; // perspective depth

    // Animation Loop
    const render = () => {
      time += 0.005;

      // Clear canvas with a very soft ambient fade
      ctx.fillStyle = '#080808';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Smooth mouse coordinates interpolation
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      const scrollY = scrollRef.current.y;
      const viewportHeight = window.innerHeight;
      const scrollPercent = Math.min(scrollY / (viewportHeight * 0.95), 1.2); // Morph completed near bottom of hero

      // Set coordinate center
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      // Render & Project particles
      particles.forEach((p) => {
        // 1. Core rotation math in 3D
        let rx = p.ox;
        let ry = p.oy;
        let rz = p.oz;

        // Apply distinct rotations per ring group
        if (p.ring === 0) {
          // Core slow wobble
          const angleY = time * 1.5;
          const cosY = Math.cos(angleY);
          const sinY = Math.sin(angleY);
          const x1 = rx * cosY - rz * sinY;
          const z1 = rx * sinY + rz * cosY;
          rx = x1;
          rz = z1;
        } else if (p.ring === 1) {
          // Middle ring rotation around Y
          const angleY = time * 0.8;
          const cosY = Math.cos(angleY);
          const sinY = Math.sin(angleY);
          const x1 = rx * cosY - rz * sinY;
          const z1 = rx * sinY + rz * cosY;
          rx = x1;
          rz = z1;
        } else if (p.ring === 2) {
          // Outer tilted ring rotation around X and Z
          const angleX = time * 0.5;
          const cosX = Math.cos(angleX);
          const sinX = Math.sin(angleX);
          const y1 = ry * cosX - rz * sinX;
          const z1 = ry * sinX + rz * cosX;

          const angleZ = time * 0.2;
          const cosZ = Math.cos(angleZ);
          const sinZ = Math.sin(angleZ);
          rx = rx * cosZ - y1 * sinZ;
          ry = rx * sinZ + y1 * cosZ;
          rz = z1;
        } else {
          // Outer vertical ring rotation around Y and X
          const angleY = -time * 0.4;
          const cosY = Math.cos(angleY);
          const sinY = Math.sin(angleY);
          const x1 = rx * cosY - rz * sinY;
          const z1 = rx * sinY + rz * cosY;

          const angleX = time * 0.15;
          const cosX = Math.cos(angleX);
          const sinX = Math.sin(angleX);
          ry = ry * cosX - z1 * sinX;
          rz = ry * sinX + z1 * cosX;
          rx = x1;
        }

        // 2. Mouse gravity interaction (subtle push/pull)
        const distToMouse = Math.hypot(rx - mouse.x * 0.15, ry - mouse.y * 0.15);
        if (distToMouse < 180) {
          const factor = (180 - distToMouse) / 180;
          // Subtly warp towards or away based on ring ID
          const pull = (p.ring % 2 === 0 ? 1 : -1) * factor * 18;
          const dx = (rx - mouse.x * 0.15) / (distToMouse || 1);
          const dy = (ry - mouse.y * 0.15) / (distToMouse || 1);
          rx += dx * pull;
          ry += dy * pull;
        }

        // 3. Scroll morphing path (break apart and flow down)
        // Target state when fully scrolled: a vertical shimmering streamline wave leading downwards
        const flowY = scrollPercent * centerY * 1.8 + (p.ox % 200) * 1.5; // Staggered vertical trail
        const flowX = Math.sin(flowY * 0.007 + time * 2) * 55 + (Math.random() - 0.5) * 8; // Sine wave flow path
        const flowZ = (p.ox % 50) - 25; // Narrow depth

        // Smoothly interpolate between original 3D rotation and flow streamline
        const finalX = rx * (1 - scrollPercent) + flowX * scrollPercent;
        const finalY = ry * (1 - scrollPercent) + flowY * scrollPercent;
        const finalZ = rz * (1 - scrollPercent) + flowZ * scrollPercent;

        // 4. Projection to 2D screen coordinates
        const scale = fov / (fov + finalZ);
        const projX = centerX + finalX * scale;
        const projY = centerY + finalY * scale;

        // 5. Draw Particle with shimmer
        const shimmer = Math.sin(time * 3 + p.shimmerOffset) * 0.35 + 0.65;
        ctx.beginPath();
        ctx.arc(projX, projY, p.size * scale * (p.ring === 0 ? 1.1 : 1.0), 0, Math.PI * 2);
        
        // Setup opacity and color
        ctx.fillStyle = p.color;
        ctx.globalAlpha = shimmer * scale * (1 - Math.max(0, scrollPercent - 1.0)); // Fade out completely at extreme scroll
        ctx.fill();
        ctx.globalAlpha = 1.0;
      });

      // Draw subtle ambient glow in core
      if (scrollPercent < 1) {
        const glowGradient = ctx.createRadialGradient(
          centerX,
          centerY,
          0,
          centerX,
          centerY,
          180 * (1 - scrollPercent)
        );
        glowGradient.addColorStop(0, 'rgba(212, 175, 55, 0.03)');
        glowGradient.addColorStop(0.5, 'rgba(26, 26, 26, 0.01)');
        glowGradient.addColorStop(1, 'transparent');
        ctx.fillStyle = glowGradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
