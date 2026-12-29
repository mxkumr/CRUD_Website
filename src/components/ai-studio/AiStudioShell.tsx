'use client';

import { useEffect, type ReactNode } from 'react';
import SmoothScroll from '@/components/site/SmoothScroll';
import { AiLangProvider, useAiLang } from './AiLang';

function AiStudioFrame({ children }: { children: ReactNode }) {
  const { lang } = useAiLang();

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add('ai-studio-root');
    return () => {
      html.classList.remove('ai-studio-root');
    };
  }, []);

  return (
    <SmoothScroll>
      <div className="ai-studio" data-lang={lang} lang={lang === 'ta' ? 'ta' : 'en'}>
        {children}
      </div>
    </SmoothScroll>
  );
}

export default function AiStudioShell({ children }: { children: ReactNode }) {
  return (
    <AiLangProvider>
      <AiStudioFrame>{children}</AiStudioFrame>
    </AiLangProvider>
  );
}
