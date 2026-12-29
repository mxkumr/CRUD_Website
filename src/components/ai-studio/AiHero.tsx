'use client';

import HeroShader from '@/components/ui/hero';
import { useAiLang } from './AiLang';
import WhatsAppCta from './WhatsAppCta';

function CalendarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15.5" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 3.5v3.5M16 3.5v3.5M3.5 10h17" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export default function AiHero() {
  const { lang, copy } = useAiLang();
  const { hero, consultationBanner, services } = copy;

  return (
    <section id="overview" className="relative overflow-hidden border-b border-[#E3EBE7] bg-white">
      <HeroShader />
      <div className="ai-wrap relative grid gap-8 py-10 md:gap-12 md:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
        <div>
          <p className="ai-kicker">{hero.eyebrow}</p>
          <h1
            className={`ai-display mt-5 font-semibold leading-[1.05] text-[#12201C] ${
              lang === 'ta'
                ? 'max-w-3xl text-[1.85rem] sm:text-[2.55rem] lg:text-[3.05rem]'
                : 'max-w-[16ch] text-[2.05rem] sm:text-[3.15rem] lg:text-[3.7rem]'
            }`}
          >
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-[#5F6F69]">{hero.supporting}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#services" className="ai-btn ai-btn-primary">
              {hero.primaryCta}
            </a>
            <WhatsAppCta message={copy.wa.general} className="ai-btn ai-btn-ghost">
              {hero.secondaryCta}
            </WhatsAppCta>
          </div>
        </div>

        <aside className="ai-glass hidden p-6 backdrop-blur-xl backdrop-saturate-150 md:block md:p-7">
          <p className="ai-kicker">{copy.ui.whatWeAutomate}</p>
          <ol className="mt-5 divide-y divide-[#0C3F34]/10">
            {services.map((service) => (
              <li key={service.id} className="flex items-baseline justify-between gap-4 py-3">
                <span className="font-mono text-[0.72rem] text-[#B94335]">{service.index}</span>
                <a href={`#${service.id}`} className="flex-1 text-[0.95rem] text-[#12201C] hover:text-[#0C3F34]">
                  {service.title}
                </a>
              </li>
            ))}
          </ol>
        </aside>
      </div>

      <div className="ai-wrap relative pb-10 md:pb-16">
        <div className="ai-card grid overflow-hidden border border-[#0C3F34] bg-[#0C3F34] text-white md:grid-cols-[1fr_auto]">
          <div className="flex gap-4 p-6 md:items-center md:p-8">
            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white">
              <CalendarIcon />
            </span>
            <div>
              <p className="ai-kicker !text-[#C9DDD4]">{consultationBanner.kicker}</p>
              <p className="ai-display mt-2 text-xl font-semibold leading-snug md:text-2xl">{consultationBanner.title}</p>
              <p className="mt-2 text-sm text-white/75">{consultationBanner.body}</p>
            </div>
          </div>
          <div className="flex items-center border-t border-white/10 p-6 md:border-l md:border-t-0 md:p-8">
            <WhatsAppCta
              message={copy.wa.consultation}
              className="ai-btn ai-btn-light w-full md:w-auto"
              ariaLabel={copy.ui.bookConsultation}
            >
              {consultationBanner.cta} →
            </WhatsAppCta>
          </div>
        </div>
      </div>
    </section>
  );
}
