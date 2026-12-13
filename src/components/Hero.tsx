'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollToElement } from '@/lib/utils';
import { GlassFold } from '@/components/ui/glass-fold';
import { PalmTreeLogo } from '@/components/PalmTreeLogo';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const portalLetterRef = useRef<HTMLSpanElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current || !portalLetterRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '+=150%',
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(portalLetterRef.current, {
        scale: 35,
        opacity: 0.05,
        ease: 'power2.inOut',
      }, 0);

      if (contentRef.current) {
        tl.to(contentRef.current, {
          opacity: 0,
          scale: 1.04,
          ease: 'power1.out',
        }, 0);
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleCTAClick = () => {
    scrollToElement('event-form', 80);
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center text-center overflow-hidden bg-transparent text-[#fafafa] px-6 sm:px-8 py-24"
      id="hero"
      aria-label="Início - Buffet Flamboyant"
    >
      {/* WebGL GlassFold Shader Background */}
      <GlassFold
        color1="#eab308"
        color2="#594403"
        color3="#CFBD87"
        speed={0.4}
        scale={1.2}
        noise={0.08}
        className="absolute inset-0 -z-10 pointer-events-none opacity-80"
      />

      {/* Dark overlay for contrast */}
      <div className="absolute inset-0 -z-10 bg-[#050505]/65 pointer-events-none" aria-hidden="true" />

      {/* Main Hero Container - Perfectly Centered */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-5xl mx-auto flex flex-col items-center justify-center text-center w-full"
      >
        {/* Freely Floating Logo with Animation Sequence */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.3, ease: [0.23, 1, 0.32, 1] }}
          className="mb-8 flex justify-center w-full"
        >
          <PalmTreeLogo />
        </motion.div>

        {/* Eye-catching Glowing Liquid Glass CTA Badge with Slower Fade */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
          className="mb-5 px-4 flex justify-center w-full"
        >
          <button
            onClick={handleCTAClick}
            className="group relative inline-flex items-center gap-3 px-7 py-3 rounded-full bg-gradient-to-r from-gold-500/25 via-gold-400/15 to-gold-600/25 border border-gold-400/60 text-gold-200 text-xs sm:text-sm font-mono uppercase tracking-[0.25em] shadow-[0_0_30px_rgba(234,179,8,0.35),inset_0_1px_1px_rgba(255,255,255,0.3)] hover:shadow-[0_0_45px_rgba(234,179,8,0.65)] hover:border-gold-300 transition-all duration-300 cursor-pointer backdrop-blur-xl overflow-hidden"
          >
            <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 pointer-events-none" />
            <span className="relative z-10 w-2.5 h-2.5 rounded-full bg-gold-400 animate-pulse shadow-[0_0_10px_#eab308]" />
            <span className="relative z-10">25 Anos de Tradição · Agende sua Celebração</span>
            <span className="relative z-10 text-gold-300 transition-transform group-hover:translate-x-1.5">→</span>
          </button>
        </motion.div>

        {/* Striking Luxury Headline with Slower Fade-in Effect */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="relative mb-6 w-full flex flex-col items-center justify-center text-center"
        >
          <h1 className="flex flex-col items-center justify-center text-center tracking-tight w-full">
            <span className="text-xl sm:text-3xl font-light text-gold-300 tracking-[0.2em] uppercase mb-4 flex items-center justify-center gap-3 flex-wrap">
              A Arte de Celebrar no{' '}
              <span className="font-bodoni italic font-medium text-4xl sm:text-6xl text-gold-200 normal-case tracking-normal drop-shadow-[0_0_25px_rgba(234,179,8,0.4)]">
                Buffet
              </span>
            </span>
            <span className="font-bodoni-display text-5xl sm:text-8xl lg:text-9xl font-black gradient-gold tracking-tight filter drop-shadow-[0_10px_30px_rgba(234,179,8,0.35)] py-2 flex items-center justify-center gap-1">
              FLAMB
              <span
                ref={portalLetterRef}
                className="inline-block relative text-gold-400 cursor-pointer transform-gpu"
                title="Portal Flamboyant"
              >
                O
                <span className="absolute inset-0 rounded-full border border-gold-400/60 animate-ping pointer-events-none opacity-40" />
              </span>
              YANT
            </span>
          </h1>

          <p className="mt-5 text-lg sm:text-2xl text-cream-200/90 max-w-xl mx-auto font-display font-light text-balance leading-relaxed text-center">
            Gastronomia autoral e cenários incomparáveis.
          </p>
        </motion.div>

        {/* Liquid Glass Enhanced Action Buttons with Slower Fade-in */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, delay: 0.7, ease: [0.23, 1, 0.32, 1] }}
          className="flex flex-col sm:flex-row gap-5 sm:gap-[13px] items-center justify-center w-full max-w-2xl mx-auto mt-6"
        >
          <button
            onClick={handleCTAClick}
            className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 px-9 sm:px-[48.5px] py-4.5 sm:py-[18.5px] rounded-2xl bg-gradient-to-r from-gold-300 via-gold-500 to-gold-600 text-dark-900 font-bold text-sm font-mono uppercase tracking-wider shadow-[0_0_35px_rgba(234,179,8,0.5),inset_0_1px_1px_rgba(255,255,255,0.4)] hover:shadow-[0_0_50px_rgba(234,179,8,0.8)] transition-all duration-300 cursor-pointer overflow-hidden active:scale-95"
            aria-label="Solicitar Orçamento"
          >
            <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 pointer-events-none" />
            <span className="relative z-10">Solicitar Orçamento</span>
            <div className="relative z-10 w-7 h-7 rounded-xl bg-dark-900/15 flex items-center justify-center transition-transform group-hover:translate-x-1.5">
              <svg className="w-4 h-4 text-dark-900" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
          </button>

          <button
            onClick={() => scrollToElement('carousel', 80)}
            className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-9 sm:px-[57px] py-4.5 sm:py-[19.5px] rounded-2xl bg-white/[0.05] border border-gold-500/30 text-gold-200 font-semibold text-sm font-mono uppercase tracking-wider cursor-pointer shadow-[0_10px_30px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.15)] hover:border-gold-400 hover:bg-gold-500/10 hover:shadow-[0_0_30px_rgba(234,179,8,0.3)] transition-all duration-300 backdrop-blur-xl"
            aria-label="Ver Celebrações"
          >
            <span>Ver Celebrações</span>
            <span className="text-gold-400 group-hover:translate-y-0.5 transition-transform">↓</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
