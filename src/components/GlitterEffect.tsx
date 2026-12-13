'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface GlitterEffectProps {
  className?: string;
  density?: number;
  color?: string;
  speed?: number;
}

export function GlitterEffect({
  className = '',
  density = 30,
  color = '#eab308',
  speed = 1,
}: GlitterEffectProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const particlesRef = useRef<Particle[]>([]);
  const reducedMotion = useReducedMotion();
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect() || { width: 0, height: 0 };
      const dpr = window.devicePixelRatio || 1;

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;

      setContainerSize({ width: rect.width, height: rect.height });

      // Reinitialize particles on resize
      initParticles();
    };

    const initParticles = () => {
      particlesRef.current = [];
      const count = Math.floor((containerSize.width * containerSize.height) / 15000 * density);

      for (let i = 0; i < count; i++) {
        particlesRef.current.push(createParticle());
      }
    };

    const createParticle = (): Particle => {
      const size = Math.random() * 3 + 0.5;
      return {
        x: Math.random() * containerSize.width,
        y: containerSize.height + Math.random() * 100,
        size,
        baseSize: size,
        speedY: -(Math.random() * 0.8 + 0.3) * speed,
        speedX: (Math.random() - 0.5) * 0.5 * speed,
        opacity: Math.random() * 0.6 + 0.2,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        twinkleOffset: Math.random() * Math.PI * 2,
        hue: 45 + Math.random() * 15, // Gold hue range
        life: 1,
        decay: Math.random() * 0.0005 + 0.0002,
      };
    };

    const animate = () => {
      if (reducedMotion) {
        // Just draw static particles
        drawParticles();
        return;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Clear with slight trail for motion blur effect
      ctx.fillStyle = 'rgba(10, 10, 10, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      updateParticles();
      drawParticles();

      animationRef.current = requestAnimationFrame(animate);
    };

    const updateParticles = () => {
      const { width, height } = containerSize;
      particlesRef.current = particlesRef.current
        .map(p => {
          p.y += p.speedY;
          p.x += p.speedX;

          // Twinkle effect
          p.opacity = (Math.sin(Date.now() * p.twinkleSpeed + p.twinkleOffset) * 0.3 + 0.5) * (0.6 + p.life * 0.4);

          // Gentle horizontal drift
          p.speedX += (Math.random() - 0.5) * 0.005;
          p.speedX = Math.max(-0.3, Math.min(0.3, p.speedX));

          // Life decay
          p.life -= p.decay;

          // Reset if out of bounds or dead
          if (p.y < -20 || p.life <= 0) {
            const newP = createParticle();
            newP.y = height + 20;
            newP.x = Math.random() * width;
            return newP;
          }

          return p;
        })
        .filter(p => p.life > 0 && p.y > -20);

      // Add new particles occasionally
      if (particlesRef.current.length < density && Math.random() < 0.02) {
        particlesRef.current.push(createParticle());
      }
    };

    const drawParticles = () => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;

      particlesRef.current.forEach(p => {
        const x = p.x * dpr;
        const y = p.y * dpr;
        const size = p.size * dpr;
        const opacity = p.opacity * p.life;

        // Create radial gradient for glow effect
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, size * 3);
        gradient.addColorStop(0, `hsla(${p.hue}, 90%, 65%, ${opacity})`);
        gradient.addColorStop(0.3, `hsla(${p.hue}, 80%, 55%, ${opacity * 0.6})`);
        gradient.addColorStop(1, `hsla(${p.hue}, 70%, 45%, 0)`);

        ctx.beginPath();
        ctx.arc(x, y, size * 3, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Core particle
        ctx.beginPath();
        ctx.arc(x, y, size * 0.6, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 90%, 75%, ${opacity})`;
        ctx.fill();
      });
    };

    resize();
    window.addEventListener('resize', resize);

    if (!reducedMotion) {
      animate();
    } else {
      drawParticles();
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [reducedMotion, density, color, speed, containerSize.width, containerSize.height]);

  return (
    <div
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 1
      }}
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          width: '100%',
          height: '100%'
        }}
      />
    </div>
  );
}

interface Particle {
  x: number;
  y: number;
  size: number;
  baseSize: number;
  speedY: number;
  speedX: number;
  opacity: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  hue: number;
  life: number;
  decay: number;
}