'use client';

import Image from 'next/image';
import Link from 'next/link';
import { AI_STUDIO_PATH } from '@/lib/ai-studio/content';
import { contact } from '@/lib/site-data';
import { useAiLang } from './AiLang';
import WhatsAppCta from './WhatsAppCta';

export default function AiFooter() {
  const { copy } = useAiLang();
  const india = contact.locations.find((location) => location.label === 'India') ?? contact.locations[0];

  return (
    <footer className="bg-[#0C3F34] py-14 pb-24 text-white">
      <div className="ai-wrap grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/crud-circle.png" alt="" width={40} height={40} unoptimized className="h-9 w-9 rounded-full" />
            <div>
              <p className="ai-display font-semibold">CRUD AI & Automations</p>
              <p className="text-sm text-white/70">{copy.ui.studioOf}</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
            {copy.ui.footerBlurb}
          </p>
        </div>
        <div>
          <p className="ai-kicker !text-[#C9DDD4]">{copy.ui.studio}</p>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li>
              <Link href="/" className="hover:text-white">
                The CRUD Studio
              </Link>
            </li>
            <li>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>{india.phone}</li>
            {'whatsapp' in india && india.whatsapp ? <li>WhatsApp · {india.whatsapp}</li> : null}
          </ul>
        </div>
        <div>
          <p className="ai-kicker !text-[#C9DDD4]">{copy.ui.legal}</p>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li>
              <Link href={`${AI_STUDIO_PATH}/privacy`}>{copy.ui.privacy}</Link>
            </li>
            <li>
              <Link href={`${AI_STUDIO_PATH}/terms`}>{copy.ui.terms}</Link>
            </li>
          </ul>
          <WhatsAppCta message={copy.wa.consultation} className="ai-btn ai-btn-light mt-6">
            {copy.ui.freeConsultation}
          </WhatsAppCta>
        </div>
      </div>
      <div className="ai-wrap mt-10 border-t border-white/15 pt-6 text-xs text-white/55">
        © {new Date().getFullYear()} CRUD Studio. {copy.ui.rights}
      </div>
    </footer>
  );
}
