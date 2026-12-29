import { contact } from '@/lib/site-data';

/** Digits only, country code included. Never invent a number. */
export function getWhatsAppNumber(): string {
  const fromEnv = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, '') ?? '';
  if (fromEnv.length >= 10) return fromEnv;

  const india = contact.locations.find((l) => l.label === 'India');
  const fromSite = india && 'whatsapp' in india ? String(india.whatsapp).replace(/\D/g, '') : '';
  return fromSite;
}

export function whatsappUrl(message: string): string {
  const number = getWhatsAppNumber();
  const text = encodeURIComponent(message.trim());
  if (!number) return `https://wa.me/?text=${text}`;
  return `https://wa.me/${number}?text=${text}`;
}

export const waMessages = {
  general:
    'Hello CRUD Studio, I am interested in understanding how business automation can improve my operations. I would like to book a free consultation.',
  consultation:
    'Hello CRUD Studio, I would like to book a free automation consultation. I have a repetitive business process I would like to discuss.',
  service: (serviceName: string) =>
    `Hello CRUD Studio, I am interested in your ${serviceName} solution. I would like to discuss my requirements and receive a quotation.`,
  workflow: (workflowName: string) =>
    `Hello CRUD Studio, I explored your ${workflowName} demonstration and would like to build something similar for my business.`,
  quotePlan: (planName: string) =>
    `Hello CRUD Studio, I am interested in your ${planName} offering. I would like to discuss my requirements and receive a quotation.`,
} as const;
