'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface RootUnderlineProps {
  width?: number;
  className?: string;
  delay?: number;
}

export function RootUnderline({ width = 600, className = '', delay = 0 }: RootUnderlineProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !pathRef.current) return;

    const ctx = gsap.context(() => {
      const path = pathRef.current!;
      const length = path.getTotalLength();

      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
        opacity: 1,
      });

      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 1.8,
        ease: 'power2.inOut',
        delay: delay,
      });

      // Subtle organic pulse after drawing
      gsap.to(path, {
        filter: 'url(#rootGlow)',
        duration: 2,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: delay + 1.8,
      });
    }, svgRef);

    return () => ctx.revert();
  }, [reducedMotion, delay]);

  // Generate organic root-like path
  const generateRootPath = (w: number, h: number) => {
    const points: [number, number][] = [];
    const segments = 12;
    const amplitude = h * 0.3;

    for (let i = 0; i <= segments; i++) {
      const x = (w * i) / segments;
      // Organic wavy line with varying amplitude
      const baseY = h * 0.5;
      const wave1 = Math.sin((i / segments) * Math.PI * 2.5) * amplitude * 0.6;
      const wave2 = Math.sin((i / segments) * Math.PI * 5) * amplitude * 0.25;
      const wave3 = Math.sin((i / segments) * Math.PI * 1.2) * amplitude * 0.15;
      const taper = 1 - Math.abs(i / segments - 0.5) * 0.6; // Thicker in middle
      const y = baseY + wave1 + wave2 + wave3;

      points.push([x, y]);
    }

    // Create smooth curve through points
    let pathData = `M${points[0][0]},${points[0][1]}`;

    for (let i = 1; i < points.length - 1; i++) {
      const xc = (points[i][0] + points[i + 1][0]) / 2;
      const yc = (points[i][1] + points[i + 1][1]) / 2;
      pathData += ` Q${points[i][0]},${points[i][1]} ${xc},${yc}`;
    }

    // Last point
    const last = points[points.length - 1];
    const prev = points[points.length - 2];
    pathData += ` Q${prev[0]},${prev[1]} ${last[0]},${last[1]}`;

    return pathData;
  };

  const pathData = generateRootPath(width, 40);

  return (
    <svg
      ref={svgRef}
      width={width}
      height={60}
      viewBox={`0 0 ${width} 60`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      style={{ display: 'block' }}
    >
      <defs>
        <linearGradient id="rootGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ca8a04" stopOpacity="0.6" />
          <stop offset="30%" stopColor="#eab308" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#fde047" stopOpacity="1" />
          <stop offset="70%" stopColor="#eab308" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ca8a04" stopOpacity="0.6" />
        </linearGradient>
        <filter id="rootGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="rootGlowStrong" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Main root line */}
      <path
        ref={pathRef}
        d={pathData}
        stroke="url(#rootGradient)"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        filter="url(#rootGlow)"
      />

      {/* Thicker base line for more presence */}
      <path
        d={pathData}
        stroke="url(#rootGradient)"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity="0.5"
        filter="url(#rootGlowStrong)"
      />

      {/* Small root hairs/branches */}
      <g stroke="url(#rootGradient)" strokeWidth="1" strokeLinecap="round" opacity="0.4">
        {/* Generate a few small branches */}
        {Array.from({ length: 5 }).map((_, i) => {
          const x = (width * (i + 1)) / 6;
          const y = 30 + Math.sin(i * 1.5) * 8;
          const branchLength = 15 + Math.sin(i) * 8;
          const angle = (Math.sin(i * 2) - 0.5) * 0.8;
          const endX = x + Math.sin(angle) * branchLength;
          const endY = y + Math.cos(angle) * branchLength;
          // Use deterministic pseudo-random based on index for consistent SSR/client
          const branchOpacity = 0.3 + ((i * 17) % 100) / 100 * 0.3;
          return (
            <path
              key={i}
              d={`M${x},${y} Q${x + Math.sin(angle) * branchLength * 0.5},${y + Math.cos(angle) * branchLength * 0.5} ${endX},${endY}`}
              strokeWidth={1}
              opacity={branchOpacity}
            />
          );
        })}
      </g>

      {/* Tiny particles along the root */}
      <g fill="url(#rootGradient)">
        {Array.from({ length: 8 }).map((_, i) => {
          const x = (width * (i + 1)) / 9;
          const baseY = 30 + Math.sin(i * 1.3) * 6;
          const y = baseY + (Math.sin(i * 3) * 3);
          const r = 1.5 + Math.sin(i) * 0.8;
          // Use deterministic pseudo-random based on index for consistent SSR/client
          const particleOpacity = 0.5 + ((i * 23) % 100) / 100 * 0.4;
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={r}
              opacity={particleOpacity}
            />
          );
        })}
      </g>
    </svg>
  );
}