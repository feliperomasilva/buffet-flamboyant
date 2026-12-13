import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 11) {
    return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 7)}-${cleaned.slice(7)}`;
  }
  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 6)}-${cleaned.slice(6)}`;
  }
  return phone;
}

export function formatDateForDisplay(date: string): string {
  const [year, month, day] = date.split('-');
  return `${day}/${month}/${year}`;
}

export function formatDateForWhatsApp(date: string): string {
  const [year, month, day] = date.split('-');
  return `${day}/${month}/${year}`;
}

export function validateEmail(email: string): boolean {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

export function validatePhone(phone: string): boolean {
  const cleaned = phone.replace(/\D/g, '');
  return cleaned.length >= 10 && cleaned.length <= 11;
}

export function generateWhatsAppLink(phone: string, message: string): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encodedMessage}`;
}

export function scrollToElement(elementId: string, offset = 80): void {
  const element = document.getElementById(elementId);
  if (element) {
    const elementPosition = element.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: elementPosition - offset,
      behavior: 'smooth',
    });
  }
}

export const EVENT_TYPES = [
  { value: 'formatura', label: 'Formatura' },
  { value: 'casamento', label: 'Casamento' },
  { value: 'aniversario', label: 'Aniversário' },
  { value: 'debutante', label: 'Debutante (15 anos)' },
  { value: 'corporativo', label: 'Evento Corporativo' },
  { value: 'outro', label: 'Outro' },
] as const;

export const RENTAL_CATEGORIES = [
  {
    id: 'formatura',
    label: 'Formatura',
    iconImage: '/images/beca.png',
    description: 'Tudo para sua formatura inesquecível'
  },
  {
    id: 'casamento',
    label: 'Casamento',
    iconImage: '/images/aliancas.png',
    description: 'O casamento dos sonhos com estrutura completa'
  },
  {
    id: 'aniversario',
    label: 'Aniversário',
    iconImage: '/images/aniversario.png',
    description: 'Festas de aniversário memoráveis'
  },
  {
    id: 'som',
    label: 'Som',
    iconImage: '/images/caixadesom.png',
    description: 'Equipamentos de áudio profissional'
  },
  {
    id: 'iluminacao',
    label: 'Iluminação',
    iconImage: '/images/iluminacao.png',
    description: 'Iluminação cênica e decorativa'
  },
  {
    id: 'barman',
    label: 'Barman',
    iconImage: '/images/barman.png',
    description: 'Serviço de bar completo com profissionais'
  },
] as const;

export type EventType = typeof EVENT_TYPES[number]['value'];
export type RentalCategoryId = typeof RENTAL_CATEGORIES[number]['id'];
