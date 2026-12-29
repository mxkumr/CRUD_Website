'use client';

import type { ReactNode } from 'react';
import { whatsappUrl } from '@/lib/ai-studio/whatsapp';

type Props = {
  message: string;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
};

export default function WhatsAppCta({ message, children, className = '', ariaLabel }: Props) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}
