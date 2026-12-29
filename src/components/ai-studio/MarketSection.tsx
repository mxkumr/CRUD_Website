'use client';

import { useAiLang } from './AiLang';
import Reveal from './Reveal';
import StatPictures from './StatPictures';
import StuckCarousel from './StuckCarousel';

export default function MarketSection() {
  const { copy } = useAiLang();
  const { market, researchStats } = copy;

  return (
    <section className="border-b border-[#E3EBE7] bg-[#F4F8F6] py-20 md:py-28">
      <div className="ai-wrap">
        <Reveal>
          <p className="ai-kicker">{market.eyebrow}</p>
          <h2 className="ai-display mt-4 max-w-3xl text-[2rem] font-semibold leading-[1.1] md:text-[2.75rem]">
            {market.heading}
          </h2>
          <p className="mt-5 max-w-2xl text-[1.02rem] leading-relaxed text-[#5F6F69]">{market.lede}</p>
        </Reveal>

        <StatPictures stats={researchStats} />

        <StuckCarousel items={market.challenges} />

        <Reveal className="mt-16">
          <blockquote className="ai-card relative overflow-hidden border border-[#E3EBE7] bg-white px-6 py-8 md:px-12 md:py-11">
            <span
              aria-hidden="true"
              className="ai-display pointer-events-none absolute left-4 top-2 text-[4.5rem] leading-none text-[#0C3F34]/25 md:left-8 md:text-[5.5rem]"
            >
              “
            </span>
            <span className="absolute inset-y-6 left-3 w-1 rounded-full bg-[#0C3F34]" aria-hidden="true" />
            <p className="ai-display relative max-w-4xl text-[1.35rem] font-semibold leading-snug text-[#0C3F34] md:text-[1.85rem]">
              {market.close}
            </p>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
