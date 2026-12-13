'use client';

import { motion } from 'motion/react';
import { PhosphorIcons } from '@/components/ui/Icons';

const PILLARS = [
  {
    id: 'elegantes',
    title: 'Ambientes Elegantes',
    description: 'Espaços sofisticados e versáteis, projetados com arquitetura cenográfica para transformar seu evento em uma experiência visual única.',
    icon: 'Building',
    tag: 'Design & Espaço',
  },
  {
    id: 'completa',
    title: 'Estrutura Completa',
    description: 'Infraestrutura de ponta com cozinha industrial de alta performance, climatização inteligente, geradores e mobiliário premium.',
    icon: 'Cube',
    tag: 'Infraestrutura',
  },
  {
    id: 'inesqueciveis',
    title: 'Momentos Inesquecíveis',
    description: 'Mais de 25 anos criando memórias que duram para sempre com paixão, gastronomia autoral e excelência em cada detalhe.',
    icon: 'Heart',
    tag: 'Tradição 25 Anos',
  },
] as const;

export function ThreePillars() {
  return (
    <section className="pt-16 sm:pt-24 pb-16 sm:pb-24 relative overflow-hidden bg-[#050505]" id="pillars" aria-label="Nossos diferenciais">
      <div className="container-minimal relative z-10">
        <motion.div
          className="text-center mb-16 max-w-2xl mx-auto pt-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="eyebrow-minimal">Diferenciais</span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-tight gradient-gold mt-3">
            Referência Absoluta
          </h2>
          <p className="text-cream-200/80 text-base sm:text-lg mt-6 font-light">
            O padrão de excelência que define cada celebração no Buffet Flamboyant.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-4">
          {PILLARS.map((pillar, index) => (
            <motion.div
              key={pillar.id}
              className="card-minimal flex flex-col text-left group hover:border-gold-500/50 transition-all duration-500 relative overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-bl-full pointer-events-none transition-transform group-hover:scale-110 duration-500" />

              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 bg-white/5 border border-gold-500/20 flex items-center justify-center rounded-2xl group-hover:bg-gold-500/10 group-hover:border-gold-400 transition-all duration-300 shadow-lg">
                  {(() => {
                    const IconComponent = PhosphorIcons[pillar.icon as keyof typeof PhosphorIcons];
                    return <IconComponent className="w-6 h-6 text-gold-300 group-hover:scale-110 transition-transform duration-300" aria-hidden="true" />;
                  })()}
                </div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-gold-300/80 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
                  {pillar.tag}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-display font-semibold text-cream-50 mb-3 tracking-tight group-hover:text-gold-200 transition-colors">
                {pillar.title}
              </h3>
              <p className="text-sm sm:text-base text-cream-200/75 leading-relaxed font-light">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

