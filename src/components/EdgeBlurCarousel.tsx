'use client';

import { motion } from 'motion/react';
import EdgeBlurMarqueeHero from '@/components/ui/edge-blur-marquee-hero';

const rowImages = [
  [
    { src: '/images/status_1_1796849102629.jpg', alt: 'Festa de Aniversário Exclusiva' },
    { src: '/images/status_1_1796849124313.jpg', alt: 'Festa de 15 Anos e Bodas' },
    { src: '/images/status_1_1796849176926.jpg', alt: 'Recepção de Gala' },
  ],
  [
    { src: '/images/status_1_1796849094094.jpg', alt: 'Comemoração' },
    { src: '/images/status_1_1796849111263.jpg', alt: 'Celebração' },
    { src: '/images/status_1_1796849173078.jpg', alt: 'Decoração Impecável' },
  ],
  [
    { src: '/images/status_1_1796849182468.jpg', alt: 'Alta Gastronomia' },
    { src: '/images/status_1_1796849102629.jpg', alt: 'Aniversário' },
    { src: '/images/status_1_1796849124313.jpg', alt: 'Debutantes' },
  ],
];

export function EdgeBlurCarousel() {
  return (
    <section className="relative w-full h-[850px] sm:h-[980px] overflow-hidden bg-transparent" id="carousel" aria-label="Celebrações">
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        className="w-full h-full"
      >
        <EdgeBlurMarqueeHero
          rowImages={rowImages}
          rows={3}
          speed={32}
          cardHeight={340}
          phoneCardHeight={160}
          rainbow={0}
          sharp={200}
          curve={0}
          background="transparent"
          backdrop={true}
          backdropColor="#050505"
          backdropOpacity={80}
          backdropBlur={6}
          headline="Celebrações Inesquecíveis"
          headlineAs="h2"
          subheadline="Momentos memoráveis esculpidos com excelência e sofisticação incomparável."
          buttonText="Solicitar Orçamento"
          buttonHref="#event-form"
          headlineColor="#fafafa"
          subheadlineColor="#CFBD87"
          buttonColor="#eab308"
          buttonTextColor="#050505"
          className="w-full h-full"
        />
      </motion.div>
    </section>
  );
}
