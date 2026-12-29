'use client';

import { useState } from 'react';
import { useAiLang } from './AiLang';
import Reveal from './Reveal';

export function IndustriesSection() {
  const { copy } = useAiLang();
  const { industries, ui } = copy;

  return (
    <section className="border-b border-[#E3EBE7] py-20 md:py-28">
      <div className="ai-wrap">
        <Reveal>
          <p className="ai-kicker">{ui.industriesKicker}</p>
          <h2 className="ai-display mt-4 max-w-2xl text-[2rem] font-semibold leading-[1.1] md:text-[2.75rem]">
            {ui.industriesHeading}
          </h2>
          <p className="mt-5 max-w-2xl text-[#5F6F69]">{ui.industriesLede}</p>
        </Reveal>
        <div className="ai-card mt-12 divide-y divide-[#E3EBE7] overflow-hidden border border-[#E3EBE7] px-5 md:px-7">
          {industries.map((industry, i) => (
            <article key={industry.name} className="grid gap-4 py-7 md:grid-cols-[4rem_1fr_1.2fr] md:items-start">
              <p className="font-mono text-sm text-[#B94335]">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="ai-display text-xl font-semibold">{industry.name}</h3>
              <div>
                <ul className="grid gap-1 text-sm text-[#5F6F69] sm:grid-cols-2">
                  {industry.examples.map((example) => (
                    <li key={example}>{example}</li>
                  ))}
                </ul>
                {industry.note && (
                  <p className="mt-3 text-xs leading-relaxed text-[#B94335]">{industry.note}</p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhySection() {
  const { copy } = useAiLang();

  return (
    <section className="border-b border-[#E3EBE7] bg-[#F4F8F6] py-20 md:py-28">
      <div className="ai-wrap">
        <Reveal>
          <p className="ai-kicker">{copy.ui.whyKicker}</p>
          <h2 className="ai-display mt-4 max-w-2xl text-[2rem] font-semibold leading-[1.1] md:text-[2.75rem]">
            {copy.ui.whyHeading}
          </h2>
        </Reveal>
        <div className="ai-card mt-12 grid gap-px overflow-hidden bg-[#E3EBE7] sm:grid-cols-2">
          {copy.differentiators.map((item) => (
            <article key={item.title} className="bg-[#F4F8F6] p-6 md:p-8">
              <h3 className="ai-display text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5F6F69]">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  const { copy } = useAiLang();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="border-b border-[#E3EBE7] py-20 md:py-28">
      <div className="ai-wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="ai-kicker">{copy.ui.faqKicker}</p>
          <h2 className="ai-display mt-4 text-[2rem] font-semibold leading-[1.1] md:text-[2.5rem]">{copy.ui.faqHeading}</h2>
        </div>
        <div className="ai-card overflow-hidden border border-[#E3EBE7] bg-white px-5">
          {copy.faqs.map((item, i) => {
            const expanded = open === i;
            return (
              <div key={item.q} className="border-b border-[#E3EBE7] last:border-b-0">
                <button
                  type="button"
                  className="flex w-full items-start justify-between gap-4 py-5 text-left"
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? null : i)}
                >
                  <span className="ai-display text-[1.05rem] font-semibold">{item.q}</span>
                  <span className="mt-1 text-[#0C3F34]">{expanded ? '–' : '+'}</span>
                </button>
                {expanded && <p className="pb-5 text-sm leading-relaxed text-[#5F6F69]">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
