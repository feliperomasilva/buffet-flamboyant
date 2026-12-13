import { generateWhatsAppLink, formatDateForWhatsApp, EVENT_TYPES, RENTAL_CATEGORIES } from './utils';

const WHATSAPP_PHONE = '5514982019092';
const OWNER_NAME = 'Aurélio';
const COMPANY_NAME = 'Buffet Flamboyant';

interface EventFormData {
  name: string;
  phone: string;
  email: string;
  eventType: string;
  date: string;
  guests: string;
  message: string;
}

interface RentalFormData {
  name: string;
  phone: string;
  email: string;
  categories: string[];
  date: string;
  message: string;
}

function getEventTypeLabel(value: string): string {
  const event = EVENT_TYPES.find(e => e.value === value);
  return event?.label || value;
}

function getRentalCategoryLabels(ids: string[]): string {
  return ids
    .map(id => {
      const cat = RENTAL_CATEGORIES.find(c => c.id === id);
      return cat?.label || id;
    })
    .join(', ');
}

export function generateEventWhatsAppMessage(data: EventFormData): string {
  const eventTypeLabel = getEventTypeLabel(data.eventType);
  const formattedDate = formatDateForWhatsApp(data.date);

  return `Olá, meu nome é ${data.name} e quero fazer um ${eventTypeLabel.toLowerCase()} na data ${formattedDate}.`;
}

export function generateRentalWhatsAppMessage(data: RentalFormData): string {
  const categoriesLabel = getRentalCategoryLabels(data.categories);
  const formattedDate = formatDateForWhatsApp(data.date);

  return `Olá, meu nome é ${data.name} e quero fazer uma locação de materiais para ${categoriesLabel.toLowerCase()} na data ${formattedDate}.`;
}

export function openEventWhatsApp(data: EventFormData): void {
  const message = generateEventWhatsAppMessage(data);
  const url = generateWhatsAppLink(WHATSAPP_PHONE, message);
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function openRentalWhatsApp(data: RentalFormData): void {
  const message = generateRentalWhatsAppMessage(data);
  const url = generateWhatsAppLink(WHATSAPP_PHONE, message);
  window.open(url, '_blank', 'noopener,noreferrer');
}

export { WHATSAPP_PHONE, OWNER_NAME, COMPANY_NAME };