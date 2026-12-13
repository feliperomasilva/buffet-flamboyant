'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import { toast } from 'sonner';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { openEventWhatsApp } from '@/lib/whatsapp';
import { validateEmail, cn } from '@/lib/utils';
import { Carousel } from './Carousel';

interface FormData {
  eventType: string;
  date: string;
  guests: string;
  name: string;
  phone: string;
  email: string;
  message: string;
}

const EVENT_OPTIONS = [
  { id: 'Casamento', label: 'Casamento', desc: 'Celebração inesquecível', icon: '/images/aliancas.png' },
  { id: 'Formatura', label: 'Formatura', desc: 'Conquista memorável', icon: '/images/beca.png' },
  { id: 'Aniversario', label: 'Festa de Aniversário', desc: 'Momentos alegres', icon: '/images/aniversario.png' },
  { id: 'Corporativo', label: 'Evento Corporativo', desc: 'Networking e requinte', icon: '/images/iluminacao.png' },
  { id: '15Anos', label: '15 Anos & Bodas', desc: 'Magia e encanto', icon: '/images/aniversario.png' },
  { id: 'Outro', label: 'Outro Evento', desc: 'Personalizado para você', icon: '/images/personalizado.svg' },
];

export function EventBookingForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    eventType: '',
    date: '',
    guests: '',
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const todayDate = new Date().toISOString().split('T')[0];

  const formatPhone = (value: string): string => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length <= 2) return cleaned;
    if (cleaned.length <= 7) return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2)}`;
    return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 7)}-${cleaned.slice(7, 11)}`;
  };

  const handleSelectEventType = (eventId: string) => {
    setFormData(prev => ({ ...prev, eventType: eventId }));
    setErrors(e => ({ ...e, eventType: '' }));
    setTimeout(() => {
      setStep(2);
    }, 200);
  };

  const validateStep = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {};
    if (currentStep === 2) {
      if (!formData.date) {
        newErrors.date = 'Data obrigatória';
      } else if (formData.date < todayDate) {
        newErrors.date = 'Selecione uma data a partir de hoje (datas passadas não são permitidas)';
        toast.error('Data inválida: selecione hoje ou uma data futura');
        return false;
      }
    } else if (currentStep === 3) {
      if (!formData.name.trim()) newErrors.name = 'Nome obrigatório';
      if (!formData.phone.trim()) newErrors.phone = 'Telefone obrigatório';
      if (!formData.email.trim()) {
        newErrors.email = 'E-mail obrigatório';
      } else if (!validateEmail(formData.email)) {
        newErrors.email = 'Insira um e-mail válido (Gmail, Outlook, Hotmail, etc.)';
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextFromStep2 = () => {
    if (validateStep(2)) {
      setStep(3);
    } else {
      toast.error('Verifique a data selecionada');
    }
  };

  const handleNextFromStep3 = () => {
    if (validateStep(3)) {
      setStep(4);
    } else {
      toast.error('Verifique o e-mail e dados de contato');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.date || formData.date < todayDate) {
      toast.error('Data inválida. Selecione uma data a partir de hoje.');
      setStep(2);
      return;
    }
    if (!validateEmail(formData.email)) {
      toast.error('E-mail inválido. Insira um e-mail válido.');
      setStep(3);
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      toast.success('Enviado com sucesso!');
      setTimeout(() => {
        openEventWhatsApp(formData);
      }, 1000);
    }, 600);
  };

  const closeModal = () => {
    setIsOpen(false);
    setTimeout(() => {
      setStep(1);
      setIsSuccess(false);
      setFormData({
        eventType: '',
        date: '',
        guests: '',
        name: '',
        phone: '',
        email: '',
        message: '',
      });
    }, 300);
  };

  return (
    <>
      <section className="section-minimal text-center" id="event-form" aria-label="Orçamento de Eventos">
        <div className="container-minimal">
          <span className="eyebrow-minimal">Orçamento</span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-tight gradient-gold mt-2 mb-4">
            Solicite seu Orçamento
          </h2>
          <p className="text-cream-200/75 text-sm sm:text-base max-w-xl mx-auto font-light mb-10">
            Planeje sua celebração com atendimento personalizado.
          </p>

          <button
            onClick={() => setIsOpen(true)}
            className="btn-editorial text-sm sm:text-base px-8 py-4 mb-16"
          >
            Iniciar Orçamento Interativo
          </button>

          {/* Embedded Carousel */}
          <div className="w-full max-w-6xl mx-auto mt-6">
            <Carousel />
          </div>
        </div>
      </section>

      {/* Minimalist Modal with generous spacing and non-overlapping header */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 10 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-4xl card-minimal pt-16 pb-12 px-6 sm:pt-20 sm:pb-16 sm:px-14 my-auto max-h-[92vh] overflow-y-auto text-left shadow-2xl"
            >
              {/* Clean Flex Header with Step Indicators and non-overlapping Close Button */}
              {!isSuccess && (
                <div className="flex items-center justify-between mb-10 pb-6 border-b border-white/10 gap-4">
                  <div className="flex items-center gap-8 flex-grow overflow-x-auto py-2">
                    {[
                      { num: 1, label: 'Tipo' },
                      { num: 2, label: 'Data' },
                      { num: 3, label: 'Contato' },
                      { num: 4, label: 'Revisão' },
                    ].map((s) => (
                      <div key={s.num} className="flex items-center gap-2 flex-shrink-0">
                        <span className={cn(
                          'text-xs sm:text-sm font-mono tracking-wider',
                          step === s.num ? 'text-gold-300 font-bold' : 'text-cream-400'
                        )}>
                          0{s.num}. {s.label}
                        </span>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={closeModal}
                    className="flex-shrink-0 w-10 h-10 bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-cream-200 hover:text-white hover:bg-white/25 transition-colors cursor-pointer shadow-md"
                    aria-label="Fechar"
                  >
                    ✕
                  </button>
                </div>
              )}

              {isSuccess && (
                <div className="flex justify-end mb-6">
                  <button
                    onClick={closeModal}
                    className="w-10 h-10 bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-cream-200 hover:text-white hover:bg-white/25 transition-colors cursor-pointer shadow-md"
                    aria-label="Fechar"
                  >
                    ✕
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <AnimatePresence mode="wait">
                  {step === 1 && !isSuccess && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.15 }}
                      className="space-y-6"
                    >
                      <h3 className="text-xl sm:text-2xl font-display font-semibold text-cream-50 mb-2">
                        Selecione o tipo de evento
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {EVENT_OPTIONS.map((opt) => {
                          const isSelected = formData.eventType === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => handleSelectEventType(opt.id)}
                              className={cn(
                                'flex items-center gap-4 p-5 rounded-xl text-left cursor-pointer transition-all duration-300 border',
                                isSelected
                                  ? 'bg-gold-500/20 border-gold-400 shadow-[0_0_20px_rgba(234,179,8,0.3)]'
                                  : 'bg-white/[0.08] hover:bg-white/[0.12] border-white/15'
                              )}
                            >
                              <div className="relative w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-lg bg-gradient-to-br from-cream-50 via-cream-100 to-gold-100 border border-gold-400/50 shadow-md">
                                <div className="relative w-7 h-7">
                                  <Image
                                    src={opt.icon}
                                    alt={opt.label}
                                    fill
                                    sizes="28px"
                                    className="object-contain filter brightness-110 contrast-125"
                                  />
                                </div>
                              </div>
                              <div>
                                <span className="text-cream-50 font-display font-bold text-base block mb-0.5">
                                  {opt.label}
                                </span>
                                <span className="text-xs text-cream-200/80 font-light">{opt.desc}</span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && !isSuccess && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.15 }}
                      className="space-y-6 max-w-2xl mx-auto"
                    >
                      <h3 className="text-2xl font-display font-semibold text-cream-50 mb-4">
                        Data e Convidados ({formData.eventType})
                      </h3>

                      <div className="space-y-5">
                        <div>
                          <label className="block text-xs font-mono uppercase tracking-wider text-gold-300 mb-2">
                            Data do Evento (A partir de Hoje) *
                          </label>
                          <input
                            type="date"
                            min={todayDate}
                            value={formData.date}
                            onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                            className="input-editorial py-3.5 text-base"
                          />
                          {errors.date && <span className="text-xs text-red-400 mt-1 block">{errors.date}</span>}
                        </div>

                        <div>
                          <label className="block text-xs font-mono uppercase tracking-wider text-gold-300 mb-2">
                            Número de Convidados *
                          </label>
                          <input
                            type="number"
                            placeholder="Ex: 150"
                            value={formData.guests}
                            onChange={(e) => setFormData(prev => ({ ...prev, guests: e.target.value }))}
                            className="input-editorial py-3.5 text-base"
                          />
                        </div>
                      </div>

                      <div className="flex justify-between pt-8">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="btn-outline-editorial"
                        >
                          Voltar
                        </button>
                        <button
                          type="button"
                          onClick={handleNextFromStep2}
                          className="btn-editorial flex items-center gap-2.5 animate-pulse-save shadow-[0_0_20px_rgba(234,179,8,0.4)]"
                        >
                          <span>Continuar</span>
                          <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 bg-dark-900/40 text-gold-300 rounded border border-gold-400/40">
                            Salvo ✓
                          </span>
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && !isSuccess && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.15 }}
                      className="space-y-6 max-w-2xl mx-auto"
                    >
                      <h3 className="text-2xl font-display font-semibold text-cream-50 mb-4">
                        Informações de Contato
                      </h3>

                      <div className="space-y-5">
                        <div>
                          <label className="block text-xs font-mono uppercase tracking-wider text-gold-300 mb-2">
                            Nome Completo *
                          </label>
                          <input
                            type="text"
                            placeholder="Seu nome"
                            value={formData.name}
                            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                            className="input-editorial py-3.5 text-base"
                          />
                          {errors.name && <span className="text-xs text-red-400 mt-1 block">{errors.name}</span>}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div>
                            <label className="block text-xs font-mono uppercase tracking-wider text-gold-300 mb-2">
                              WhatsApp *
                            </label>
                            <input
                              type="text"
                              placeholder="(14) 99999-9999"
                              value={formData.phone}
                              onChange={(e) => setFormData(prev => ({ ...prev, phone: formatPhone(e.target.value) }))}
                              className="input-editorial py-3.5 text-base"
                            />
                            {errors.phone && <span className="text-xs text-red-400 mt-1 block">{errors.phone}</span>}
                          </div>

                          <div>
                            <label className="block text-xs font-mono uppercase tracking-wider text-gold-300 mb-2">
                              E-mail (Gmail, Outlook, etc.) *
                            </label>
                            <input
                              type="email"
                              placeholder="seu@email.com"
                              value={formData.email}
                              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                              className="input-editorial py-3.5 text-base"
                            />
                            {errors.email && <span className="text-xs text-red-400 mt-1 block">{errors.email}</span>}
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-mono uppercase tracking-wider text-gold-300 mb-2">
                            Observações
                          </label>
                          <textarea
                            placeholder="Detalhes adicionais..."
                            value={formData.message}
                            onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                            className="input-editorial h-32 resize-none text-base"
                          />
                        </div>
                      </div>

                      <div className="flex justify-between pt-8">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="btn-outline-editorial"
                        >
                          Voltar
                        </button>
                        <button
                          type="button"
                          onClick={handleNextFromStep3}
                          className="btn-editorial flex items-center gap-2.5 animate-pulse-save shadow-[0_0_20px_rgba(234,179,8,0.4)]"
                        >
                          <span>Revisar</span>
                          <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 bg-dark-900/40 text-gold-300 rounded border border-gold-400/40">
                            Salvo ✓
                          </span>
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 4 && !isSuccess && (
                    <motion.div
                      key="step4"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.15 }}
                      className="space-y-8"
                    >
                      <div className="mb-6">
                        <h3 className="text-2xl sm:text-3xl font-display font-bold text-cream-50 mb-2">
                          Revisar Solicitação
                        </h3>
                        <p className="text-sm text-gold-300 font-light">
                          Confira os dados abaixo antes de confirmar o envio.
                        </p>
                      </div>

                      <div className="px-8 sm:px-14 pt-14 pb-12 sm:pt-16 sm:pb-14 bg-white/[0.04] border border-gold-500/35 rounded-3xl space-y-8 sm:space-y-10 shadow-2xl mb-28">
                        <div className="flex flex-col gap-3 pb-8 border-b border-white/10">
                          <span className="text-xs uppercase font-mono tracking-wider text-cream-400">Tipo de Evento:</span>
                          <span className="text-gold-300 font-bold text-lg sm:text-xl break-words">{formData.eventType || 'Não informado'}</span>
                        </div>
                        <div className="flex flex-col gap-3 pb-8 border-b border-white/10">
                          <span className="text-xs uppercase font-mono tracking-wider text-cream-400">Data Desejada:</span>
                          <span className="text-cream-100 text-lg font-medium">{formData.date || 'Não informada'}</span>
                        </div>
                        <div className="flex flex-col gap-3 pb-8 border-b border-white/10">
                          <span className="text-xs uppercase font-mono tracking-wider text-cream-400">Número de Convidados:</span>
                          <span className="text-cream-100 text-lg font-medium">{formData.guests ? `${formData.guests} pessoas` : 'Não informado'}</span>
                        </div>
                        <div className="flex flex-col gap-3 pb-8 border-b border-white/10">
                          <span className="text-xs uppercase font-mono tracking-wider text-cream-400">Nome Completo:</span>
                          <span className="text-cream-100 text-lg font-medium break-words">{formData.name || 'Não informado'}</span>
                        </div>
                        <div className="flex flex-col gap-3 pb-8 border-b border-white/10">
                          <span className="text-xs uppercase font-mono tracking-wider text-cream-400">WhatsApp:</span>
                          <span className="text-cream-100 text-lg font-medium">{formData.phone || 'Não informado'}</span>
                        </div>
                        <div className="flex flex-col gap-3">
                          <span className="text-xs uppercase font-mono tracking-wider text-cream-400">E-mail de Contato:</span>
                          <span className="text-gold-300 text-lg font-mono break-all">{formData.email || 'Não informado'}</span>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
                        <button
                          type="button"
                          onClick={() => setStep(3)}
                          className="btn-outline-editorial w-full sm:w-auto px-8 py-4 text-base"
                        >
                          Voltar
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="btn-editorial w-full sm:w-auto px-10 py-4 text-base shadow-[0_0_35px_rgba(234,179,8,0.6)] flex items-center justify-center gap-3 animate-pulse-save"
                        >
                          <span>{isSubmitting ? 'Enviando...' : 'Confirmar e Enviar WhatsApp'}</span>
                          <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 bg-dark-900/40 text-gold-300 rounded border border-gold-400/40">
                            Pronto ✓
                          </span>
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {isSuccess && (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="py-16 text-center space-y-4"
                    >
                      <h3 className="text-3xl font-display font-bold gradient-gold">
                        Solicitação Pronta
                      </h3>
                      <p className="text-base text-cream-300 font-light">
                        Redirecionando para o WhatsApp oficial...
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
