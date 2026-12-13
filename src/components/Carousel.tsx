'use client';

import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';

interface CarouselImage {
  src: string;
  alt: string;
  title: string;
  description?: string;
}

const BIRTHDAY_IMAGES: CarouselImage[] = [
  {
    src: '/images/status_1_1796849102629.jpg',
    alt: 'Festa de Aniversário Exclusiva',
    title: 'Aniversário',
    description: 'Ambientes requintados com decoração impecável e cenografia personalizada.',
  },
  {
    src: '/images/status_1_1796849124313.jpg',
    alt: 'Festa de 15 Anos e Bodas',
    title: '15 Anos & Bodas',
    description: 'A realização de um sonho com momentos mágicos e iluminação cênica.',
  },
  {
    src: '/images/status_1_1796849176926.jpg',
    alt: 'Recepção de Aniversário com Alta Gastronomia',
    title: 'Recepção de Gala',
    description: 'Cardápios autorais assinados por chefs renomados e atendimento impecável.',
  },
  {
    src: '/images/status_1_1796849094094.jpg',
    alt: 'Comemoração de Aniversario Exclusiva',
    title: 'Comemoração',
    description: 'Banquete com culinária de altíssima qualidade, ingredientes selecionados e sabor de gosto imensurável.',
  },
  {
    src: '/images/status_1_1796849111263.jpg',
    alt: 'Festa Temática e Dourada',
    title: 'Celebração',
    description: 'Cenografia temática exclusiva combinada a estações gastronômicas artesanais e menu com experiências gustativas memoráveis.',
  },
];

export function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevIndex = (currentIndex - 1 + BIRTHDAY_IMAGES.length) % BIRTHDAY_IMAGES.length;
  const nextIndex = (currentIndex + 1) % BIRTHDAY_IMAGES.length;

  const handlePrev = useCallback(() => {
    setCurrentIndex(prevIndex);
  }, [prevIndex]);

  const handleNext = useCallback(() => {
    setCurrentIndex(nextIndex);
  }, [nextIndex]);

  // Keyboard navigation support for accessibility & relationship design
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePrev, handleNext]);

  return (
    <section className="section-minimal sm:pt-[131px]! sm:pb-[202px]! flex flex-col items-center justify-center text-center overflow-hidden" id="carousel" aria-label="Celebrações">
      <div className="container-minimal w-full flex flex-col items-center justify-center mx-auto">
        <motion.div
          className="mb-16 sm:mb-[77px] max-w-3xl mx-auto px-4 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="eyebrow-minimal">Celebrações</span>
          <h2 className="text-3xl sm:text-6xl font-display font-bold tracking-tight gradient-gold mt-2">
            Festas & Debutantes
          </h2>
          <p className="text-cream-200/80 text-base sm:text-lg mt-4 font-light max-w-xl mx-auto leading-relaxed">
            Momentos memoráveis esculpidos com excelência e sofisticação incomparável.
          </p>
        </motion.div>

        {/* Carousel Showcase with Prominent Center Image & Smaller Peek Sides */}
        <div className="relative w-full xl:w-[1267px] max-w-[1450px] mx-auto flex items-center justify-center gap-6 py-4 px-2">
          {/* Previous Peek Slide (Smaller) */}
          <motion.div
            onClick={handlePrev}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 0.35, x: 0 }}
            transition={{ duration: 0.6 }}
            className="hidden lg:block relative w-[200px] h-[340px] filter grayscale hover:grayscale-0 cursor-pointer transition-all duration-500 rounded-2xl overflow-hidden border border-gold-500/20 flex-shrink-0 shadow-xl group"
          >
            <Image
              src={BIRTHDAY_IMAGES[prevIndex].src}
              alt={BIRTHDAY_IMAGES[prevIndex].alt}
              fill
              className="object-cover transform group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/50" />
            <div className="absolute bottom-4 left-4 right-4 text-left">
              <span className="text-[9px] font-mono uppercase tracking-widest text-gold-300 block mb-0.5">Anterior</span>
              <p className="text-cream-50 font-display font-medium text-xs truncate">{BIRTHDAY_IMAGES[prevIndex].title}</p>
            </div>
          </motion.div>

          {/* Enlarged Prominent Main Center Slide with Curtain Reveal & Desktop Scale */}
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 30 }}
            whileInView={{ scale: 1, opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[1100px] lg:max-w-[1360px] aspect-[16/10] lg:aspect-[16/9] rounded-3xl overflow-hidden card-minimal p-0 flex-grow shadow-[0_60px_160px_rgba(0,0,0,0.95)] border border-gold-500/60 mx-auto"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ clipPath: 'inset(0 50% 0 50%)', opacity: 0, scale: 1.05 }}
                animate={{ clipPath: 'inset(0 0% 0 0%)', opacity: 1, scale: 1 }}
                exit={{ clipPath: 'inset(0 50% 0 50%)', opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 overflow-hidden"
              >
                <Image
                  src={BIRTHDAY_IMAGES[currentIndex].src}
                  alt={BIRTHDAY_IMAGES[currentIndex].alt}
                  fill
                  priority
                  sizes="(max-width: 1400px) 100vw, 1360px"
                  className="object-cover transform hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40" />
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Next Peek Slide (Smaller) */}
          <motion.div
            onClick={handleNext}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 0.35, x: 0 }}
            transition={{ duration: 0.6 }}
            className="hidden lg:block relative w-[200px] h-[340px] filter grayscale hover:grayscale-0 cursor-pointer transition-all duration-500 rounded-2xl overflow-hidden border border-gold-500/20 flex-shrink-0 shadow-xl group"
          >
            <Image
              src={BIRTHDAY_IMAGES[nextIndex].src}
              alt={BIRTHDAY_IMAGES[nextIndex].alt}
              fill
              className="object-cover transform group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/50" />
            <div className="absolute bottom-4 left-4 right-4 text-left">
              <span className="text-[9px] font-mono uppercase tracking-widest text-gold-300 block mb-0.5">Próxima</span>
              <p className="text-cream-50 font-display font-medium text-xs truncate">{BIRTHDAY_IMAGES[nextIndex].title}</p>
            </div>
          </motion.div>
        </div>

        {/* Caption Placed BELOW the photo for clean readability */}
        <motion.div
          key={`caption-${currentIndex}`}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-8 sm:mt-[47px] max-w-3xl mx-auto text-center px-4"
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-gold-300 px-3 py-1 bg-black/60 backdrop-blur-md rounded-md border border-gold-500/30">
              0{currentIndex + 1} / 0{BIRTHDAY_IMAGES.length}
            </span>
            <span className="text-xs font-mono uppercase tracking-widest text-cream-300/90 bg-white/5 border border-white/10 px-3 py-1 rounded-md">
              {BIRTHDAY_IMAGES[currentIndex].title}
            </span>
          </div>
          <h3 className="text-2xl sm:text-4xl font-display font-bold text-cream-50 tracking-tight mb-2">
            {BIRTHDAY_IMAGES[currentIndex].alt}
          </h3>
          {BIRTHDAY_IMAGES[currentIndex].description && (
            <p className="text-cream-200/80 text-sm sm:text-base font-light max-w-xl mx-auto leading-relaxed">
              {BIRTHDAY_IMAGES[currentIndex].description}
            </p>
          )}
        </motion.div>

        {/* Rich Animated Pagination & Controls */}
        <div className="flex flex-col items-center justify-center gap-[38px] mt-14 mx-auto">
          <div className="flex items-center justify-center gap-3">
            {BIRTHDAY_IMAGES.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${
                  index === currentIndex ? 'w-12 bg-gold-400 shadow-[0_0_15px_rgba(234,179,8,0.8)]' : 'w-3 bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Ir para slide ${index + 1}`}
              />
            ))}
          </div>

          <div className="flex items-center justify-center gap-6">
            <button
              onClick={handlePrev}
              className="btn-outline-editorial px-6 py-3 cursor-pointer group flex items-center gap-2"
              aria-label="Anterior"
            >
              <span>←</span> Anterior
            </button>
            <span className="font-mono text-xs text-gold-300 tracking-widest px-4 py-2 bg-white/5 border border-white/10 rounded-lg">
              {currentIndex + 1} de {BIRTHDAY_IMAGES.length}
            </span>
            <button
              onClick={handleNext}
              className="btn-outline-editorial px-6 py-3 cursor-pointer group flex items-center gap-2"
              aria-label="Próxima"
            >
              Próxima <span>→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

