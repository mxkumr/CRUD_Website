'use client';

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { englishCopy, type AiCopy, type AiLang } from '@/lib/ai-studio/copy';
import { tamilCopy } from '@/lib/ai-studio/copy-ta';

const STORAGE_KEY = 'crud-ai-studio-lang';

const AiLangContext = createContext<{
  lang: AiLang;
  copy: AiCopy;
  setLang: (lang: AiLang) => void;
} | null>(null);

export function AiLangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<AiLang>('en');

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'ta' || stored === 'en') setLangState(stored);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const previous = root.lang;
    root.lang = lang === 'ta' ? 'ta' : 'en';
    root.dataset.aiLang = lang;
    return () => {
      root.lang = previous || 'en';
      delete root.dataset.aiLang;
    };
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      copy: lang === 'ta' ? tamilCopy : englishCopy,
      setLang: (next: AiLang) => {
        setLangState(next);
        window.localStorage.setItem(STORAGE_KEY, next);
      },
    }),
    [lang],
  );

  return <AiLangContext.Provider value={value}>{children}</AiLangContext.Provider>;
}

export function useAiLang() {
  const value = useContext(AiLangContext);
  if (!value) {
    return {
      lang: 'en' as const,
      copy: englishCopy,
      setLang: () => undefined,
    };
  }
  return value;
}

export function LanguageToggle() {
  const { lang, copy, setLang } = useAiLang();

  return (
    <div
      className="inline-flex items-center rounded-full border border-[#E3EBE7] bg-white p-0.5"
      role="group"
      aria-label={copy.ui.language}
    >
      <button
        type="button"
        aria-pressed={lang === 'en'}
        onClick={() => setLang('en')}
        className={`rounded-full px-2.5 py-1 text-[0.72rem] font-semibold ${
          lang === 'en' ? 'bg-[#0C3F34] text-white' : 'text-[#5F6F69]'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        aria-pressed={lang === 'ta'}
        onClick={() => setLang('ta')}
        className={`rounded-full px-2.5 py-1 text-[0.72rem] font-semibold ${
          lang === 'ta' ? 'bg-[#0C3F34] text-white' : 'text-[#5F6F69]'
        }`}
      >
        தமிழ்
      </button>
    </div>
  );
}
