'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface HandwritingTextProps {
  text: string;
  className?: string;
  strokeWidth?: number;
  fontSize?: number;
  delay?: number;
  onComplete?: () => void;
}

export function HandwritingText({
  text = 'BUFFET',
  className = '',
  strokeWidth = 3,
  fontSize = 120,
  delay = 0,
  onComplete
}: HandwritingTextProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathsRef = useRef<SVGPathElement[]>([]);
  const reducedMotion = useReducedMotion();
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !svgRef.current) {
      // If reduced motion, just show the text immediately
      if (onComplete) onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const paths = pathsRef.current;
      if (paths.length === 0) return;

      // Set initial state
      gsap.set(paths, {
        strokeDasharray: (i, el) => el.getTotalLength(),
        strokeDashoffset: (i, el) => el.getTotalLength(),
        opacity: 1,
      });

      // Draw animation with handwriting feel
      gsap.to(paths, {
        strokeDashoffset: 0,
        duration: 1.2,
        ease: 'power2.out',
        stagger: 0.08,
        delay: delay,
        onComplete: () => {
          // Fade out strokes and fade in filled text
          gsap.to(paths, {
            opacity: 0,
            duration: 0.3,
            ease: 'power2.out',
            onComplete: () => {
              if (textRef.current) {
                gsap.fromTo(textRef.current,
                  { opacity: 0, scale: 0.95 },
                  { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' }
                );
              }
              if (onComplete) onComplete();
            }
          });
        }
      });
    }, svgRef);

    return () => ctx.revert();
  }, [reducedMotion, delay, onComplete]);

  // Generate SVG paths for each letter - using a handwriting-style font path
  // Since we can't embed a real handwriting font easily, we'll create path outlines
  // that simulate handwritten letters
  const letterPaths = generateHandwritingPaths(text, fontSize, strokeWidth);

  return (
    <div className={className} style={{ position: 'relative', display: 'inline-block' }}>
      <svg
        ref={svgRef}
        width={text.length * fontSize * 0.65}
        height={fontSize * 1.3}
        viewBox={`0 0 ${text.length * fontSize * 0.65} ${fontSize * 1.3}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }}
      >
        <defs>
          <linearGradient id="handwritingGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="50%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#facc15" />
          </linearGradient>
          <filter id="handwritingGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {letterPaths.map((pathData, index) => (
          <path
            key={index}
            ref={(el) => { if (el) pathsRef.current[index] = el; }}
            d={pathData.d}
            stroke="url(#handwritingGold)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            filter="url(#handwritingGlow)"
            transform={pathData.transform}
          />
        ))}
      </svg>

      {/* Filled text that appears after animation */}
      <div
        ref={textRef}
        style={{
          opacity: reducedMotion ? 1 : 0,
          fontSize: `${fontSize}px`,
          fontWeight: 800,
          fontFamily: 'Geist Display, Satoshi, Cabinet Grotesk, system-ui, sans-serif',
          background: 'linear-gradient(135deg, #fde047, #eab308, #facc15, #ca8a04)',
          backgroundSize: '200% 200%',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          letterSpacing: '-0.02em',
          lineHeight: 1.1,
        }}
        aria-hidden="true"
      >
        {text}
      </div>
    </div>
  );
}

// Generate SVG path data for handwritten-style letters
function generateHandwritingPaths(text: string, fontSize: number, strokeWidth: number) {
  const letterSpacing = fontSize * 0.6;
  const baseline = fontSize * 0.85;
  const xHeight = fontSize * 0.55;
  const capHeight = fontSize * 0.8;

  // Handwriting-style path definitions for each letter
  // These are simplified paths that mimic handwritten strokes
  const letterDefinitions: Record<string, { strokes: string[]; width: number }> = {
    'B': {
      width: letterSpacing,
      strokes: [
        // Vertical stem
        `M0,${baseline} L0,${baseline - capHeight}`,
        // Top bowl
        `M0,${baseline - capHeight} Q${letterSpacing * 0.35},${baseline - capHeight} ${letterSpacing * 0.35},${baseline - capHeight * 0.7} Q${letterSpacing * 0.5},${baseline - capHeight * 0.5} ${letterSpacing * 0.35},${baseline - capHeight * 0.3} Q0,${baseline - capHeight * 0.1} 0,${baseline - capHeight * 0.4}`,
        // Bottom bowl
        `M0,${baseline - capHeight * 0.4} Q${letterSpacing * 0.4},${baseline - capHeight * 0.4} ${letterSpacing * 0.4},${baseline - capHeight * 0.1} Q${letterSpacing * 0.5},${baseline + capHeight * 0.1} ${letterSpacing * 0.4},${baseline + capHeight * 0.3} Q0,${baseline + capHeight * 0.5} 0,${baseline + capHeight * 0.2}`,
      ]
    },
    'U': {
      width: letterSpacing,
      strokes: [
        `M0,${baseline - capHeight} L0,${baseline - capHeight * 0.2} Q0,${baseline + capHeight * 0.2} ${letterSpacing * 0.5},${baseline + capHeight * 0.2} L${letterSpacing},${baseline - capHeight * 0.2} L${letterSpacing},${baseline - capHeight}`,
      ]
    },
    'F': {
      width: letterSpacing * 0.85,
      strokes: [
        `M0,${baseline} L0,${baseline - capHeight}`,
        `M0,${baseline - capHeight} L${letterSpacing * 0.7},${baseline - capHeight}`,
        `M0,${baseline - capHeight * 0.4} L${letterSpacing * 0.55},${baseline - capHeight * 0.4}`,
      ]
    },
    'E': {
      width: letterSpacing * 0.8,
      strokes: [
        `M${letterSpacing * 0.8},${baseline - capHeight} L0,${baseline - capHeight} L0,${baseline} L${letterSpacing * 0.6},${baseline}`,
        `M0,${baseline - capHeight * 0.4} L${letterSpacing * 0.5},${baseline - capHeight * 0.4}`,
      ]
    },
    'T': {
      width: letterSpacing * 0.8,
      strokes: [
        `M0,${baseline - capHeight} L${letterSpacing * 0.8},${baseline - capHeight}`,
        `M${letterSpacing * 0.4},${baseline - capHeight} L${letterSpacing * 0.4},${baseline}`,
      ]
    },
    'A': {
      width: letterSpacing,
      strokes: [
        `M${letterSpacing * 0.5},${baseline - capHeight} L0,${baseline}`,
        `M${letterSpacing * 0.5},${baseline - capHeight} L${letterSpacing},${baseline}`,
        `M${letterSpacing * 0.15},${baseline - capHeight * 0.4} L${letterSpacing * 0.85},${baseline - capHeight * 0.4}`,
      ]
    },
    'O': {
      width: letterSpacing,
      strokes: [
        `M${letterSpacing * 0.5},${baseline - capHeight} Q0,${baseline - capHeight} 0,${baseline - capHeight * 0.5} Q0,${baseline} ${letterSpacing * 0.5},${baseline} Q${letterSpacing},${baseline} ${letterSpacing},${baseline - capHeight * 0.5} Q${letterSpacing},${baseline - capHeight} ${letterSpacing * 0.5},${baseline - capHeight}`,
      ]
    },
    'R': {
      width: letterSpacing,
      strokes: [
        `M0,${baseline} L0,${baseline - capHeight}`,
        `M0,${baseline - capHeight} Q${letterSpacing * 0.35},${baseline - capHeight} ${letterSpacing * 0.35},${baseline - capHeight * 0.7} Q${letterSpacing * 0.5},${baseline - capHeight * 0.5} ${letterSpacing * 0.35},${baseline - capHeight * 0.3} Q0,${baseline - capHeight * 0.1} 0,${baseline - capHeight * 0.4}`,
        `M0,${baseline - capHeight * 0.4} L${letterSpacing},${baseline}`,
      ]
    },
    'N': {
      width: letterSpacing,
      strokes: [
        `M0,${baseline} L0,${baseline - capHeight}`,
        `M0,${baseline - capHeight} L${letterSpacing},${baseline}`,
        `M${letterSpacing},${baseline} L${letterSpacing},${baseline - capHeight}`,
      ]
    },
    'D': {
      width: letterSpacing,
      strokes: [
        `M0,${baseline} L0,${baseline - capHeight}`,
        `M0,${baseline - capHeight} Q${letterSpacing * 0.5},${baseline - capHeight} ${letterSpacing * 0.5},${baseline - capHeight * 0.5} Q${letterSpacing},${baseline} ${letterSpacing},${baseline - capHeight * 0.5} Q${letterSpacing * 0.5},${baseline} 0,${baseline}`,
      ]
    },
    'I': {
      width: letterSpacing * 0.4,
      strokes: [
        `M${letterSpacing * 0.2},${baseline - capHeight} L${letterSpacing * 0.2},${baseline}`,
      ]
    },
    'S': {
      width: letterSpacing * 0.85,
      strokes: [
        `M${letterSpacing * 0.7},${baseline - capHeight} Q0,${baseline - capHeight} 0,${baseline - capHeight * 0.5} Q0,${baseline} ${letterSpacing * 0.7},${baseline} Q${letterSpacing * 0.7},${baseline - capHeight * 0.2} ${letterSpacing * 0.3},${baseline - capHeight * 0.4} Q0,${baseline - capHeight * 0.7} 0,${baseline - capHeight * 0.9} Q0,${baseline - capHeight} ${letterSpacing * 0.7},${baseline - capHeight}`,
      ]
    },
    'L': {
      width: letterSpacing * 0.7,
      strokes: [
        `M0,${baseline - capHeight} L0,${baseline} L${letterSpacing * 0.7},${baseline}`,
      ]
    },
    'C': {
      width: letterSpacing * 0.85,
      strokes: [
        `M${letterSpacing * 0.7},${baseline - capHeight} Q0,${baseline - capHeight} 0,${baseline - capHeight * 0.5} Q0,${baseline} ${letterSpacing * 0.7},${baseline}`,
      ]
    },
    'M': {
      width: letterSpacing * 1.1,
      strokes: [
        `M0,${baseline} L0,${baseline - capHeight}`,
        `M0,${baseline - capHeight} L${letterSpacing * 0.55},${baseline}`,
        `M${letterSpacing * 0.55},${baseline} L${letterSpacing * 0.55},${baseline - capHeight}`,
        `M${letterSpacing * 0.55},${baseline - capHeight} L${letterSpacing * 1.1},${baseline}`,
      ]
    },
    'P': {
      width: letterSpacing * 0.85,
      strokes: [
        `M0,${baseline} L0,${baseline - capHeight}`,
        `M0,${baseline - capHeight} Q${letterSpacing * 0.4},${baseline - capHeight} ${letterSpacing * 0.4},${baseline - capHeight * 0.7} Q${letterSpacing * 0.55},${baseline - capHeight * 0.5} ${letterSpacing * 0.4},${baseline - capHeight * 0.3} Q0,${baseline - capHeight * 0.1} 0,${baseline - capHeight * 0.4}`,
      ]
    },
    'H': {
      width: letterSpacing,
      strokes: [
        `M0,${baseline} L0,${baseline - capHeight}`,
        `M${letterSpacing},${baseline} L${letterSpacing},${baseline - capHeight}`,
        `M0,${baseline - capHeight * 0.4} L${letterSpacing},${baseline - capHeight * 0.4}`,
      ]
    },
    'V': {
      width: letterSpacing,
      strokes: [
        `M0,${baseline - capHeight} L${letterSpacing * 0.5},${baseline} L${letterSpacing},${baseline - capHeight}`,
      ]
    },
    'W': {
      width: letterSpacing * 1.2,
      strokes: [
        `M0,${baseline - capHeight} L${letterSpacing * 0.3},${baseline} L${letterSpacing * 0.6},${baseline - capHeight * 0.4} L${letterSpacing * 0.9},${baseline} L${letterSpacing * 1.2},${baseline - capHeight}`,
      ]
    },
    'X': {
      width: letterSpacing,
      strokes: [
        `M0,${baseline - capHeight} L${letterSpacing},${baseline}`,
        `M${letterSpacing},${baseline - capHeight} L0,${baseline}`,
      ]
    },
    'Y': {
      width: letterSpacing,
      strokes: [
        `M0,${baseline - capHeight} L${letterSpacing * 0.5},${baseline - capHeight * 0.4}`,
        `M${letterSpacing},${baseline - capHeight} L${letterSpacing * 0.5},${baseline - capHeight * 0.4}`,
        `M${letterSpacing * 0.5},${baseline - capHeight * 0.4} L${letterSpacing * 0.5},${baseline}`,
      ]
    },
    'Z': {
      width: letterSpacing * 0.85,
      strokes: [
        `M0,${baseline - capHeight} L${letterSpacing * 0.85},${baseline - capHeight}`,
        `M${letterSpacing * 0.85},${baseline - capHeight} L0,${baseline}`,
        `M0,${baseline} L${letterSpacing * 0.85},${baseline}`,
      ]
    },
    'G': {
      width: letterSpacing,
      strokes: [
        `M${letterSpacing * 0.5},${baseline - capHeight} Q0,${baseline - capHeight} 0,${baseline - capHeight * 0.5} Q0,${baseline} ${letterSpacing * 0.5},${baseline} Q${letterSpacing},${baseline} ${letterSpacing},${baseline - capHeight * 0.5}`,
        `M${letterSpacing},${baseline - capHeight * 0.5} L${letterSpacing * 0.5},${baseline - capHeight * 0.5}`,
      ]
    },
    'J': {
      width: letterSpacing * 0.7,
      strokes: [
        `M${letterSpacing * 0.7},${baseline - capHeight} L${letterSpacing * 0.7},${baseline} Q${letterSpacing * 0.7},${baseline + capHeight * 0.1} ${letterSpacing * 0.35},${baseline + capHeight * 0.1} L0,${baseline + capHeight * 0.1}`,
      ]
    },
    'K': {
      width: letterSpacing,
      strokes: [
        `M0,${baseline} L0,${baseline - capHeight}`,
        `M0,${baseline - capHeight * 0.4} L${letterSpacing},${baseline - capHeight}`,
        `M0,${baseline - capHeight * 0.4} L${letterSpacing},${baseline}`,
      ]
    },
    'Q': {
      width: letterSpacing,
      strokes: [
        `M${letterSpacing * 0.5},${baseline - capHeight} Q0,${baseline - capHeight} 0,${baseline - capHeight * 0.5} Q0,${baseline} ${letterSpacing * 0.5},${baseline} Q${letterSpacing},${baseline} ${letterSpacing},${baseline - capHeight * 0.5} Q${letterSpacing},${baseline - capHeight} ${letterSpacing * 0.5},${baseline - capHeight}`,
        `M${letterSpacing * 0.6},${baseline - capHeight * 0.2} L${letterSpacing},${baseline + capHeight * 0.2}`,
      ]
    },
  };

  const paths: { d: string; transform: string }[] = [];
  let currentX = 0;

  for (const char of text.toUpperCase()) {
    const letter = letterDefinitions[char];
    if (letter) {
      for (const stroke of letter.strokes) {
        paths.push({
          d: stroke,
          transform: `translate(${currentX}, 0)`,
        });
      }
      currentX += letter.width;
    } else {
      // Space or unknown character
      currentX += letterSpacing * 0.3;
    }
  }

  return paths;
}