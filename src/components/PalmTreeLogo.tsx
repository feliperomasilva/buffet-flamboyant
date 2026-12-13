'use client';

import { motion } from 'motion/react';

interface PalmTreeLogoProps {
  className?: string;
  size?: number;
}

export function PalmTreeLogo({ className = '', size }: PalmTreeLogoProps) {
  const dimensionStyle = size ? { width: size, height: size } : undefined;

  // Exact primary site gold tone filter (#CFBD87) with organic silhouette drop-shadow (hugs the palm tree shape, not square)
  const goldFilterStyle = {
    filter: 'brightness(0) saturate(100%) invert(78%) sepia(22%) saturate(580%) hue-rotate(5deg) brightness(95%) contrast(90%) drop-shadow(0 0 22px rgba(207, 189, 135, 0.75))',
  };

  return (
    <div className={`relative flex flex-col items-center justify-center ${className}`}>
      {/*
        Palm Tree Logo:
        - Trunk and ground remain completely static and rock-solid.
        - Only the upper leaves crown sways with a gentle organic motion.
        - Colored in the exact primary site gold tone (#CFBD87).
        - Glow uses organic filter drop-shadow to hug the silhouette perfectly without square borders.
      */}
      <div
        className={size ? "relative flex items-center justify-center" : "relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[380px] lg:h-[380px] mx-auto flex items-center justify-center"}
        style={dimensionStyle}
      >
        {/* Layer 1: Static Base, Trunk & Ground (100% still) */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img
            src="/images/imagemlogo.svg"
            alt=""
            aria-hidden="true"
            style={goldFilterStyle}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Layer 2: Dynamic Upper Leaves Crown (Only top part sways gently) */}
        <motion.div
          animate={{ rotate: [0, -1.5, 0, 1.5, 0] }}
          transition={{
            repeat: Infinity,
            repeatType: 'loop',
            duration: 7,
            ease: 'easeInOut',
          }}
          className="absolute inset-0 overflow-hidden pointer-events-none origin-bottom"
          style={{
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 55%, 0% 55%)',
            transformOrigin: '50% 55%',
          }}
        >
          <img
            src="/images/imagemlogo.svg"
            alt="Buffet Flamboyant Emblem"
            style={goldFilterStyle}
            className="w-full h-full object-contain"
          />
        </motion.div>

        {/* Ground Sweep Reveal (Gold Gradient Bar drawing from left to right on load) */}
        {!size && (
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: [0, 1, 1] }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-4/5 h-[4px] bg-gradient-to-r from-transparent via-[#CFBD87] to-transparent origin-left shadow-[0_0_20px_#CFBD87]"
            style={{ transformOrigin: 'left center' }}
          />
        )}
      </div>
    </div>
  );
}
