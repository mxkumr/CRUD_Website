'use client';

import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { useLenis } from '@/components/site/SmoothScroll';
import type { AiCopy } from '@/lib/ai-studio/copy';
import { useAiLang } from './AiLang';
import Reveal from './Reveal';
import WhatsAppCta from './WhatsAppCta';

const ease = [0.22, 1, 0.36, 1] as const;

function StepCards({
  crud,
  client,
  deliverable,
  copy,
}: {
  crud: string;
  client: string;
  deliverable: string;
  copy: AiCopy;
}) {
  return (
    <div className="mt-5 grid gap-3 md:mt-6 md:grid-cols-3 md:gap-4">
      <div className="ai-card border border-[#E3EBE7] bg-[#F4F8F6] p-4">
        <p className="ai-kicker">{copy.ui.whatCrudDoes}</p>
        <p className="mt-2 text-sm leading-relaxed text-[#12201C]">{crud}</p>
      </div>
      <div className="ai-card border border-[#E3EBE7] bg-white p-4">
        <p className="ai-kicker">{copy.ui.whatYouContribute}</p>
        <p className="mt-2 text-sm leading-relaxed text-[#12201C]">{client}</p>
      </div>
      <div className="ai-card border border-[#E3EBE7] bg-white p-4">
        <p className="ai-kicker">{copy.ui.whatYouReceive}</p>
        <p className="mt-2 text-sm leading-relaxed text-[#12201C]">{deliverable}</p>
      </div>
    </div>
  );
}

function StaticProcess({ copy }: { copy: AiCopy }) {
  const methodSteps = copy.methodSteps;
  return (
    <ol className="mt-14">
      {methodSteps.map((step, i) => (
        <li key={step.index} className="grid gap-6 border-t border-[#E3EBE7] py-10 md:grid-cols-[7rem_1fr]">
          <div>
            <p className="ai-display text-3xl font-semibold text-[#0C3F34]">{step.index}</p>
            {i < methodSteps.length - 1 && <span className="mt-4 hidden h-16 w-px bg-[#E3EBE7] md:block" />}
          </div>
          <div>
            <h3 className="ai-display text-2xl font-semibold">{step.title}</h3>
            <p className="mt-2 text-[#5F6F69]">{step.summary}</p>
            <StepCards crud={step.crud} client={step.client} deliverable={step.deliverable} copy={copy} />
          </div>
        </li>
      ))}
    </ol>
  );
}

function ScrollProcess() {
  const { copy } = useAiLang();
  const methodSteps = copy.methodSteps;
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);
  const { scrollTo } = useLenis();
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    const next = Math.min(methodSteps.length - 1, Math.floor(Math.min(0.999, Math.max(0, value)) * methodSteps.length));
    setActive(next);
  });

  const step = methodSteps[active] ?? methodSteps[0];
  const progress = methodSteps.length <= 1 ? 1 : active / (methodSteps.length - 1);

  const jumpTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const start = window.scrollY + track.getBoundingClientRect().top;
    const distance = Math.max(track.offsetHeight - window.innerHeight, 0);
    const slice = (index + 0.42) / methodSteps.length;
    scrollTo(start + slice * distance);
  };

  return (
    <div
      ref={trackRef}
      className="relative mt-10"
      style={{ height: `${methodSteps.length * 78}vh` }}
      aria-label={copy.ui.methodLabel}
    >
      <div className="sticky top-[4.25rem] flex h-[calc(100svh-4.25rem)] items-start pt-8 md:items-center md:pt-0">
        <div className="ai-wrap grid w-full items-start gap-5 md:grid-cols-[13.5rem_1fr] md:items-center md:gap-10">
          <div className="relative">
            <div className="absolute bottom-3 left-[0.7rem] top-3 w-px bg-[#E3EBE7] md:left-[0.85rem]" aria-hidden />
            <motion.div
              className="absolute left-[0.7rem] top-3 w-px origin-top bg-[#0C3F34] md:left-[0.85rem]"
              style={{ height: `calc((100% - 1.5rem) * ${progress})` }}
              aria-hidden
            />
            <ol className="relative flex gap-2 overflow-x-auto pb-1 md:flex-col md:gap-1 md:overflow-visible md:pb-0">
              {methodSteps.map((item, index) => {
                const current = index === active;
                const done = index < active;
                return (
                  <li key={item.index} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => jumpTo(index)}
                      aria-current={current ? 'step' : undefined}
                      className={`flex items-center gap-3 rounded-2xl px-1 py-1.5 text-left transition-colors md:w-full md:px-0 ${
                        current ? 'text-[#0C3F34]' : done ? 'text-[#1F6A56]' : 'text-[#5F6F69]'
                      }`}
                    >
                      <span
                        className={`relative z-10 flex h-6 w-6 items-center justify-center rounded-full border text-[0.62rem] font-semibold md:h-7 md:w-7 ${
                          current
                            ? 'border-[#0C3F34] bg-[#0C3F34] text-white'
                            : done
                              ? 'border-[#1F6A56] bg-[#F4F8F6] text-[#0C3F34]'
                              : 'border-[#E3EBE7] bg-white text-[#5F6F69]'
                        }`}
                      >
                        {item.index}
                      </span>
                      <span className={`hidden text-sm md:block ${current ? 'font-semibold' : 'font-medium'}`}>{item.title}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="min-h-[22rem] md:min-h-[26rem]" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={step.index}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.42, ease }}
              >
                <p className="font-mono text-xs tracking-[0.16em] text-[#B94335]">
                  {step.index} / {String(methodSteps.length).padStart(2, '0')}
                </p>
                <h3 className="ai-display mt-2 text-[1.7rem] font-semibold leading-tight md:text-4xl">{step.title}</h3>
                <p className="mt-2 max-w-2xl text-sm text-[#5F6F69] md:text-base">{step.summary}</p>
                <StepCards crud={step.crud} client={step.client} deliverable={step.deliverable} copy={copy} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MethodSection() {
  const reduce = useReducedMotion();
  const { copy } = useAiLang();

  return (
    <section id="process" className="border-b border-[#E3EBE7] py-20 md:py-28">
      <div className="ai-wrap">
        <Reveal>
          <p className="ai-kicker">{copy.ui.methodKicker}</p>
          <h2 className="ai-display mt-4 max-w-2xl text-[2rem] font-semibold leading-[1.1] md:text-[2.75rem]">
            {copy.ui.methodHeading}
          </h2>
        </Reveal>
        {reduce ? <StaticProcess copy={copy} /> : null}
      </div>

      {reduce ? null : <ScrollProcess />}

      <div className="ai-wrap">
        <WhatsAppCta message={copy.wa.consultation} className="ai-btn ai-btn-primary mt-8">
          {copy.ui.startConsultation}
        </WhatsAppCta>
      </div>
    </section>
  );
}
