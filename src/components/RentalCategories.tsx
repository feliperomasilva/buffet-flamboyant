'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { RENTAL_CATEGORIES } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface RentalCategoriesProps {
  selectedCategories: string[];
  onToggleCategory: (id: string) => void;
}

export function RentalCategories({ selectedCategories, onToggleCategory }: RentalCategoriesProps) {
  return (
    <section className="section-minimal" id="rental-categories" aria-label="Categorias de Locação">
      <div className="container-minimal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-20 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="eyebrow-minimal">Infraestrutura</span>
          <h3 className="text-3xl sm:text-5xl font-display font-bold tracking-tight gradient-gold mt-2">
            Equipamentos & Serviços
          </h3>
          <p className="text-cream-200/80 text-base sm:text-lg mt-4 font-light">
            Selecione uma ou mais opções para compor seu evento com o padrão Flamboyant. Você pode escolher múltiplos itens livremente.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl mx-auto" role="group" aria-label="Categorias de locação">
          {RENTAL_CATEGORIES.map((category, index) => {
            const isSelected = selectedCategories.includes(category.id);
            return (
              <motion.button
                key={category.id}
                onClick={() => onToggleCategory(category.id)}
                className={cn(
                  'card-minimal flex flex-col items-center text-center cursor-pointer w-full p-10 sm:p-12 relative overflow-hidden group',
                  isSelected
                    ? 'border-gold-400 bg-gold-500/10 shadow-[0_0_40px_rgba(234,179,8,0.3)] ring-1 ring-gold-400'
                    : 'border-white/10 hover:border-gold-500/40'
                )}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                aria-pressed={isSelected}
              >
                {/* Luminous Icon Box with Image from /images/ */}
                <div className="relative mb-8 w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center rounded-3xl bg-gradient-to-br from-cream-50 via-cream-100 to-gold-100 border-2 border-gold-400/60 shadow-[0_0_30px_rgba(255,255,255,0.3)] group-hover:scale-110 transition-transform duration-500">
                  <div className="absolute inset-0 rounded-3xl bg-gold-300/30 blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative w-14 h-14 sm:w-16 sm:h-16 z-10">
                    <Image
                      src={category.iconImage}
                      alt={category.label}
                      fill
                      sizes="64px"
                      className="object-contain filter brightness-110 contrast-125 drop-shadow-[0_3px_6px_rgba(0,0,0,0.35)]"
                    />
                  </div>
                </div>

                <h4 className="text-2xl font-display font-bold text-cream-50 mb-3 tracking-tight">
                  {category.label}
                </h4>
                <p className="text-sm sm:text-base text-cream-200/75 leading-relaxed mb-8 font-light">
                  {category.description}
                </p>

                <div className="mt-auto pt-2">
                  <span className={cn(
                    'inline-block px-6 py-2.5 rounded-full text-xs font-mono font-semibold uppercase tracking-wider transition-all duration-300',
                    isSelected
                      ? 'bg-gold-400 text-dark-900 shadow-[0_0_20px_rgba(234,179,8,0.6)]'
                      : 'bg-white/5 text-gold-300 border border-gold-500/30 group-hover:bg-gold-500/15'
                  )}>
                    {isSelected ? 'Selecionado ✓' : 'Selecionar'}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
