'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { PhosphorIcons } from '@/components/ui/Icons';
import { scrollToElement } from '@/lib/utils';

const CONTACT_INFO = {
  phone: '(14) 98201-9092',
  email: 'contato@buffetflamboyant.com.br',
  address: 'Avenida República, 3736 — Marília, SP',
  whatsapp: '5514982019092',
};

const SOCIAL_LINKS = [
  { name: 'Instagram', icon: 'InstagramLogo', url: 'https://instagram.com/aureliocom' },
  { name: 'Facebook', icon: 'FacebookLogo', url: 'https://facebook.com/buffetflamboyant' },
  { name: 'WhatsApp', icon: 'WhatsappLogo', url: 'https://wa.me/5514982019092' },
] as const;

const QUICK_LINKS = [
  { label: 'Início', href: 'hero' },
  { label: 'Celebrações', href: 'carousel' },
  { label: 'Diferenciais', href: 'pillars' },
  { label: 'Orçamento', href: 'event-form' },
  { label: 'Locação', href: 'rental-section' },
] as const;

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (id: string) => {
    scrollToElement(id, 80);
  };

  return (
    <footer className="section-minimal sm:pt-[242px]! sm:pb-[179px]! border-t border-gold-500/20 bg-gradient-to-b from-[#050505] to-[#0a0a0a] relative overflow-hidden" id="footer" role="contentinfo">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold-500/5 via-transparent to-transparent pointer-events-none" />

      <div className="container-minimal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="card-minimal grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 sm:mb-[77px] w-full border border-gold-500/25 bg-black/40 backdrop-blur-xl">

          {/* Company info */}
          <div className="flex flex-col items-start text-left">
            <div className="mb-6">
              <Image
                src="/images/imagemlogo.svg"
                alt="Buffet Flamboyant - Logo"
                width={120}
                height={120}
                className="filter drop-shadow-[0_0_25px_rgba(234,179,8,0.5)] object-contain"
                priority
              />
            </div>
            <p className="text-sm text-cream-200/80 font-light leading-relaxed mb-6">
              25 anos de tradição em alta gastronomia, cenografia e eventos inesquecíveis.
            </p>
            <span className="eyebrow-minimal text-[10px]">Tradição e Requinte</span>
          </div>

          {/* Contact */}
          <div className="text-left">
            <h3 className="text-xs font-mono uppercase tracking-[0.25em] text-gold-300 mb-6 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
              Contato
            </h3>
            <div className="space-y-3 font-mono text-xs text-cream-300/90">
              <p><strong className="text-gold-300">Tel:</strong> {CONTACT_INFO.phone}</p>
              <p className="break-all"><strong className="text-gold-300">Email:</strong> {CONTACT_INFO.email}</p>
              <p><strong className="text-gold-300">End:</strong> {CONTACT_INFO.address}</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="text-left">
            <h3 className="text-xs font-mono uppercase tracking-[0.25em] text-gold-300 mb-6 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
              Navegação
            </h3>
            <ul className="space-y-3 font-light text-sm" role="list">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-cream-300 hover:text-gold-300 transition-colors cursor-pointer text-left flex items-center gap-2 group"
                  >
                    <span className="text-gold-400 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="text-left">
            <h3 className="text-xs font-mono uppercase tracking-[0.25em] text-gold-300 mb-6 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
              Redes Sociais
            </h3>
            <div className="flex gap-4">
              {SOCIAL_LINKS.map((social) => {
                const IconComponent = PhosphorIcons[social.icon as keyof typeof PhosphorIcons];
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 bg-white/5 border border-gold-500/30 flex items-center justify-center rounded-xl hover:border-gold-400 hover:bg-gold-500/10 transition-all duration-300 shadow-lg group"
                    aria-label={social.name}
                  >
                    <IconComponent className="w-5 h-5 text-gold-300 group-hover:scale-110 transition-transform" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-cream-400/80 w-full max-w-7xl mx-auto px-4 py-6 border-t border-white/10">
          <p>© {currentYear} Buffet Flamboyant. Todos os direitos reservados. Inovar é a nossa tradição.</p>
          <button
            onClick={() => handleNavClick('hero')}
            className="sm:mt-[14px] text-gold-300 hover:text-gold-200 transition-colors cursor-pointer flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg hover:border-gold-500/40"
          >
            <span>Voltar ao topo</span>
            <span className="text-gold-400">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

