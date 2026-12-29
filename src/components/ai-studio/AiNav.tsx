'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AI_STUDIO_PATH } from '@/lib/ai-studio/content';
import { LanguageToggle, useAiLang } from './AiLang';
import WhatsAppCta from './WhatsAppCta';

export default function AiNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { copy } = useAiLang();
  const navLinks = copy.nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open ? 'border-[#E3EBE7] bg-white/95 backdrop-blur-md' : 'border-transparent bg-white'
      }`}
    >
      <div className="ai-wrap flex h-[4.25rem] items-center justify-between gap-4">
        <Link href={AI_STUDIO_PATH} className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image
            src="/crud-circle.png"
            alt="CRUD Studio"
            width={40}
            height={40}
            unoptimized
            className="h-9 w-9 rounded-full object-cover"
            priority
          />
          <span className="leading-tight">
            <span className="ai-display block text-[0.95rem] font-semibold text-[#12201C]">CRUD</span>
            <span className="block text-[0.68rem] tracking-[0.08em] text-[#5F6F69]">AI & Automations</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={`${AI_STUDIO_PATH}${link.href}`}
              className="whitespace-nowrap text-[0.86rem] text-[#5F6F69] transition-colors hover:text-[#12201C]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <WhatsAppCta
            message={copy.wa.consultation}
            className="ai-btn ai-btn-primary !hidden !min-h-[2.5rem] !whitespace-nowrap !px-4 text-[0.82rem] md:!inline-flex"
            ariaLabel={copy.ui.bookConsultation}
          >
            {copy.ui.freeConsultation}
          </WhatsAppCta>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E3EBE7] lg:hidden"
            aria-expanded={open}
            aria-controls="ai-mobile-nav"
            aria-label={open ? copy.ui.closeMenu : copy.ui.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? copy.ui.closeMenu : copy.ui.openMenu}</span>
            <span className="flex flex-col gap-1.5">
              <span className={`block h-px w-4 bg-[#12201C] transition ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
              <span className={`block h-px w-4 bg-[#12201C] transition ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div id="ai-mobile-nav" className="border-t border-[#E3EBE7] bg-white lg:hidden">
          <nav className="ai-wrap flex flex-col py-4" aria-label="Mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={`${AI_STUDIO_PATH}${link.href}`}
                className="border-b border-[#E3EBE7] py-3.5 text-[1.05rem] text-[#12201C]"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <WhatsAppCta
              message={copy.wa.consultation}
              className="ai-btn ai-btn-primary mt-4"
              ariaLabel={copy.ui.bookConsultation}
            >
              {copy.ui.freeConsultation}
            </WhatsAppCta>
          </nav>
        </div>
      )}
    </header>
  );
}
