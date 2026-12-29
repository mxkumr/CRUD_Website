'use client';

import { useAiLang } from './AiLang';
import PricingNoteIcon from './PricingNoteIcons';
import Reveal from './Reveal';
import WhatsAppCta from './WhatsAppCta';

export default function PricingSection() {
  const { copy } = useAiLang();
  const { pricingPlans, maintenancePlans, pricingNotes, ui } = copy;

  return (
    <section id="pricing" className="border-b border-[#E3EBE7] bg-[#F4F8F6] py-20 md:py-28">
      <div className="ai-wrap">
        <Reveal>
          <p className="ai-kicker">{ui.pricingKicker}</p>
          <h2 className="ai-display mt-4 max-w-2xl text-[2rem] font-semibold leading-[1.1] md:text-[2.75rem]">
            {ui.pricingHeading}
          </h2>
          <p className="mt-5 max-w-2xl text-[#5F6F69]">{ui.pricingLede}</p>
        </Reveal>

        <div className="mt-12 grid gap-4 overflow-visible pt-2 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <article
              key={plan.id}
              className={`ai-card relative flex flex-col border p-6 transition duration-300 ease-out hover:z-10 hover:-translate-y-2.5 hover:shadow-[0_22px_48px_rgba(12,63,52,0.14)] motion-reduce:transform-none md:p-7 ${
                plan.featured ? 'border-[#0C3F34] bg-[#0C3F34] text-white' : 'border-[#E3EBE7] bg-white'
              }`}
            >
              <p className={`ai-kicker ${plan.featured ? '!text-[#C9DDD4]' : ''}`}>{plan.name}</p>
              <p className="ai-display mt-4 text-3xl font-semibold">{plan.price}</p>
              <p className={`mt-3 text-sm leading-relaxed ${plan.featured ? 'text-white/75' : 'text-[#5F6F69]'}`}>{plan.blurb}</p>
              <ul className="mt-6 flex-1 space-y-2">
                {plan.features.map((feature) => (
                  <li key={feature} className={`border-t py-2 text-sm ${plan.featured ? 'border-white/15 text-white/90' : 'border-[#E3EBE7] text-[#12201C]'}`}>
                    {feature}
                  </li>
                ))}
              </ul>
              <WhatsAppCta
                message={copy.wa.quotePlan(plan.name)}
                className={`ai-btn mt-6 ${plan.featured ? 'ai-btn-light' : 'ai-btn-primary'}`}
              >
                {plan.cta}
              </WhatsAppCta>
            </article>
          ))}
        </div>

        <div className="mt-14">
          <p className="ai-kicker">{ui.maintenanceKicker}</p>
          <h3 className="ai-display mt-3 text-2xl font-semibold">{ui.maintenanceHeading}</h3>
          <p className="mt-2 max-w-2xl text-sm text-[#5F6F69]">{ui.maintenanceLede}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {maintenancePlans.map((plan) => (
              <div key={plan.name} className="ai-card border border-[#E3EBE7] bg-white p-5">
                <p className="ai-display text-lg font-semibold">{plan.name}</p>
                <p className="mt-1 text-[#0C3F34]">{plan.price}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#5F6F69]">{plan.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="ai-card mt-10 border border-[#E3EBE7] bg-white p-6">
          <p className="ai-kicker">{ui.pricingNotesKicker}</p>
          <p className="mt-3 text-sm text-[#5F6F69]">{ui.pricingNotesLede}</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {pricingNotes.map((note) => (
              <li key={note.icon} className="flex items-center gap-2.5 text-sm text-[#12201C]">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[0.7rem] bg-[#E7F1ED] text-[#0C3F34]">
                  <PricingNoteIcon name={note.icon} />
                </span>
                {note.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
