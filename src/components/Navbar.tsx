'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PalmTreeLogo } from './PalmTreeLogo';
import { scrollToElement } from '@/lib/utils';

const NAV_ITEMS = [
  { label: 'Início', href: 'hero' },
  { label: 'Celebrações', href: 'carousel' },
  { label: 'Diferenciais', href: 'pillars' },
  { label: 'Orçamento', href: 'event-form' },
  { label: 'Locação', href: 'rental-section' },
];

export function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    scrollToElement(id, 80);
  };

  const isScrolled = mounted && scrolled;

  return (
    <motion.header
      initial={{ opacity: 0, y: -25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.3, ease: [0.23, 1, 0.32, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 sm:px-8 pt-6 pointer-events-none"
    >
      <nav
        className={`pointer-events-auto flex items-center justify-between gap-6 px-6 sm:px-8 py-3.5 transition-all duration-700 backdrop-blur-3xl ${
          isScrolled
            ? 'bg-[#080808]/90 border border-gold-500/40 shadow-[0_25px_60px_rgba(0,0,0,0.9),inset_0_1px_1px_rgba(255,255,255,0.2)] rounded-2xl'
            : 'bg-[#050505]/60 border border-gold-500/20 shadow-[0_15px_40px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.15)] rounded-2xl'
        } max-w-7xl w-full mx-auto relative overflow-hidden`}
      >
        {/* Liquid Glass Specular Highlight Refraction Layer */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/10 via-gold-500/5 to-white/5 pointer-events-none opacity-60" aria-hidden="true" />
        <div className="absolute -top-12 left-1/4 w-1/2 h-12 bg-gold-400/20 blur-2xl pointer-events-none" aria-hidden="true" />

        {/* Logo brand */}
        <button
          onClick={() => handleNavClick('hero')}
          className="flex items-center gap-3.5 group cursor-pointer text-left relative z-10"
          aria-label="Buffet Flamboyant - Voltar ao início"
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-gold-400/30 via-gold-600/20 to-dark-900 border border-gold-400/50 flex items-center justify-center group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(234,179,8,0.5)] transition-all duration-300">
            <PalmTreeLogo size={24} className="w-6 h-6 text-gold-300" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-sm sm:text-base tracking-[0.2em] text-gold-200 uppercase leading-none drop-shadow">
              Flamboyant
            </span>
            <span className="text-[10px] font-mono text-gold-400/80 tracking-[0.25em] uppercase mt-1">
              Buffet & Eventos
            </span>
          </div>
        </button>

        {/* Desktop Liquid Glass Navigation Links */}
        <div className="hidden md:flex items-center gap-1.5 xl:gap-[17px] bg-black/40 px-3.5 xl:px-[46px] py-1.5 rounded-xl border border-white/10 backdrop-blur-md relative z-10 shadow-inner">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.href}
              onClick={() => handleNavClick(item.href)}
              className="px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider text-cream-200 hover:text-gold-300 hover:bg-gold-500/20 transition-all duration-300 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Action CTA with Liquid Glass Glow */}
        <div className="hidden sm:flex items-center relative z-10">
          <button
            onClick={() => handleNavClick('event-form')}
            className="group relative inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-gradient-to-r from-gold-300 via-gold-500 to-gold-600 text-dark-900 font-bold text-xs font-mono uppercase tracking-[0.2em] shadow-[0_0_30px_rgba(234,179,8,0.45)] hover:shadow-[0_0_45px_rgba(234,179,8,0.7)] hover:border-gold-200 border border-gold-300/60 transition-all duration-300 active:scale-95 cursor-pointer overflow-hidden"
          >
            <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 pointer-events-none" />
            <span className="relative z-10">Orçamento</span>
            <div className="relative z-10 w-6 h-6 rounded-lg bg-dark-900/15 flex items-center justify-center transition-transform group-hover:translate-x-1">
              <svg className="w-4 h-4 text-dark-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden relative z-10 w-11 h-11 rounded-xl bg-white/5 border border-gold-500/30 flex items-center justify-center text-gold-300 hover:bg-gold-500/15 transition-colors cursor-pointer shadow-md"
          aria-label="Menu principal"
        >
          <div className="w-5 h-4 flex flex-col justify-between relative">
            <span
              className={`w-full h-0.5 bg-gold-400 rounded-full transition-transform duration-300 ${
                mobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''
              }`}
            />
            <span
              className={`w-full h-0.5 bg-gold-400 rounded-full transition-opacity duration-300 ${
                mobileMenuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`w-full h-0.5 bg-gold-400 rounded-full transition-transform duration-300 ${
                mobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile Fullscreen Liquid Glass Overlay Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(0% at 90% 10%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 90% 10%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 90% 10%)' }}
            transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
            className="fixed inset-0 z-40 bg-[#050505]/95 backdrop-blur-3xl flex flex-col items-center justify-center p-6 md:hidden pointer-events-auto"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold-500/10 via-transparent to-transparent pointer-events-none" />

            <div className="absolute top-6 right-6">
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-gold-300 cursor-pointer shadow-xl hover:bg-white/20 transition-colors"
                aria-label="Fechar menu"
              >
                ✕
              </button>
            </div>

            <div className="flex flex-col items-center gap-6 text-center relative z-10">
              {NAV_ITEMS.map((item, index) => (
                <motion.button
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => handleNavClick(item.href)}
                  className="font-display text-2xl font-bold text-cream-100 hover:text-gold-300 transition-colors cursor-pointer py-2 tracking-wide"
                >
                  {item.label}
                </motion.button>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="mt-6"
              >
                <button
                  onClick={() => handleNavClick('event-form')}
                  className="px-10 py-5 rounded-2xl bg-gradient-to-r from-gold-300 via-gold-500 to-gold-600 text-dark-900 font-bold text-base font-mono uppercase tracking-widest shadow-[0_0_35px_rgba(234,179,8,0.6)] cursor-pointer"
                >
                  Solicitar Orçamento
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

