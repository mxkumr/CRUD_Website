'use client';

import { useEffect, useState } from 'react';
import { useAiLang } from './AiLang';
import WhatsAppCta from './WhatsAppCta';

export default function FloatingWhatsApp() {
  const { copy } = useAiLang();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <WhatsAppCta
      message={copy.wa.consultation}
      className="ai-btn ai-btn-primary fixed bottom-4 right-4 z-40 !min-h-11 !px-3 text-sm shadow-[0_8px_24px_rgba(12,63,52,0.18)] md:!px-4"
      ariaLabel={copy.ui.chatWhatsApp}
    >
      <span className="md:hidden">WA</span>
      <span className="hidden md:inline">WhatsApp</span>
    </WhatsAppCta>
  );
}
