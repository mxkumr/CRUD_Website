'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { useLenis } from '@/components/site/SmoothScroll';
import type { AiCopy, AiService } from '@/lib/ai-studio/copy';
import { useAiLang } from './AiLang';
import Reveal from './Reveal';
import ServiceIcon from './ServiceIcons';
import ServiceVector from './ServiceVectors';
import WhatsAppCta from './WhatsAppCta';

const ease = [0.22, 1, 0.36, 1] as const;

function ServicePanel({
  service,
  fill = false,
  copy,
}: {
  service: AiService;
  fill?: boolean;
  copy: AiCopy;
}) {
  return (
    <article
      id={service.id}
      className={
        fill
          ? 'ai-card grid h-auto max-h-full w-full shrink-0 overflow-y-auto border border-[#D5E3DD] bg-white md:grid-cols-12'
          : 'ai-card grid h-full w-full shrink-0 gap-4 border border-[#E3EBE7] bg-white p-4 md:grid-cols-12 md:items-center md:gap-8 md:p-8'
      }
    >
      <div
        className={
          fill
            ? 'flex flex-col bg-[#0C3F34] p-4 text-white md:col-span-4 md:p-5 lg:p-6'
            : 'md:col-span-4'
        }
      >
        <p className={`font-mono text-sm ${fill ? 'text-[#F0C9C2]' : 'text-[#B94335]'}`}>{service.index}</p>
        <h3
          className={`ai-display mt-3 font-semibold leading-tight ${
            fill ? 'text-[1.45rem] text-white md:text-[1.9rem]' : 'text-[1.55rem] md:text-[2rem]'
          }`}
        >
          {service.title}
        </h3>
        <p className={`mt-3 text-sm ${fill ? 'text-white/70' : 'text-[#5F6F69]'}`}>{service.industries}</p>
        {fill ? (
          <div className="mt-4 hidden min-h-0 flex-1 items-center justify-center md:flex">
            <ServiceVector id={service.id} />
          </div>
        ) : null}
        {fill ? (
          <div className="mt-4 md:mt-4">
            <WhatsAppCta message={copy.wa.service(service.title)} className="ai-btn ai-btn-light w-full justify-center px-3 text-[0.8rem] md:w-auto md:px-5 md:text-sm">
              {copy.ui.discuss} {service.title}
            </WhatsAppCta>
          </div>
        ) : null}
      </div>
      <div className={fill ? 'flex min-h-0 flex-col bg-[#F7FBFA] p-4 pb-16 md:col-span-8 md:p-5 md:pb-5 lg:p-6' : 'md:col-span-8'}>
        <p className={`max-w-2xl leading-relaxed text-[#12201C] ${fill ? 'text-sm md:text-[1.15rem]' : 'text-[0.98rem] md:text-[1.05rem]'}`}>
          {service.summary}
        </p>
        <ul className={fill ? 'mt-3 grid grid-cols-2 content-start gap-2 md:mt-5 md:gap-3' : 'mt-4 grid gap-3 sm:grid-cols-2'}>
          {service.items.map((item, index) => (
            <li
              key={item.title}
              className={
                fill
                  ? `flex items-start gap-2.5 rounded-[0.9rem] border border-[#E3EBE7] bg-white px-3 py-3 text-left md:gap-3 md:px-4 md:py-3.5 ${
                      index === service.items.length - 1 && service.items.length % 2 === 1 ? 'col-span-2' : ''
                    }`
                  : 'flex items-start gap-3 rounded-[0.9rem] border border-[#E3EBE7] bg-white px-4 py-4 text-left'
              }
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[0.7rem] bg-[#E7F1ED] text-[#0C3F34] md:h-10 md:w-10">
                <ServiceIcon name={item.icon} />
              </span>
              <div className="min-w-0">
                <h4 className={`font-semibold leading-snug text-[#12201C] ${fill ? 'text-[0.78rem] md:text-[1.02rem]' : 'text-sm'}`}>
                  {item.title}
                </h4>
                <p className={`mt-1 leading-snug text-[#5F6F69] ${fill ? 'text-[0.7rem] md:text-sm' : 'text-sm'}`}>
                  {item.line}
                </p>
              </div>
            </li>
          ))}
        </ul>
        {!fill ? (
          <WhatsAppCta message={copy.wa.service(service.title)} className="ai-btn ai-btn-ghost mt-4 md:mt-5">
            {copy.ui.discuss} {service.title}
          </WhatsAppCta>
        ) : null}
      </div>
    </article>
  );
}

function ServicesIntro({ copy }: { copy: AiCopy }) {
  return (
    <>
      <p className="ai-kicker">{copy.ui.servicesKicker}</p>
      <h2 className="ai-display mt-2 text-[1.7rem] font-semibold leading-[1.1] md:mt-3 md:text-[2.35rem]">
        {copy.ui.servicesHeading}
      </h2>
      <p className="mt-2 text-sm text-[#5F6F69] md:text-base">{copy.ui.servicesLede}</p>
    </>
  );
}

function StaticServices({ copy }: { copy: AiCopy }) {
  return (
    <div className="mt-8 space-y-4">
      {copy.services.map((service) => (
        <ServicePanel key={service.id} service={service} copy={copy} />
      ))}
    </div>
  );
}

function ScrollServices() {
  const { copy } = useAiLang();
  const services = copy.services;
  const trackRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);
  const { scrollTo } = useLenis();
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    const next = Math.min(services.length - 1, Math.floor(Math.min(0.999, Math.max(0, value)) * services.length));
    setActive(next);
  });

  const lockViewport = () => {
    const node = viewportRef.current;
    if (!node) return;
    if (node.scrollLeft) node.scrollLeft = 0;
    if (node.scrollTop) node.scrollTop = 0;
  };

  const jumpTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.min(services.length - 1, Math.max(0, index));
    const start = window.scrollY + track.getBoundingClientRect().top;
    const distance = Math.max(track.offsetHeight - window.innerHeight, 0);
    const slice = (clamped + 0.42) / services.length;
    scrollTo(start + slice * distance);
    lockViewport();
  };

  useEffect(() => {
    const node = viewportRef.current;
    if (!node) return;
    const reset = () => lockViewport();
    reset();
    node.addEventListener('scroll', reset);
    return () => node.removeEventListener('scroll', reset);
  }, []);

  useEffect(() => {
    const syncHash = () => {
      const id = window.location.hash.replace('#', '');
      const index = services.findIndex((service) => service.id === id);
      if (index >= 0) {
        jumpTo(index);
        lockViewport();
      }
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
    // jumpTo reads the latest track node; hash sync only needs to run on mount and hash changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scrollTo]);

  const service = services[active] ?? services[0];

  return (
    <div
      ref={trackRef}
      className="relative"
      style={{ height: `${services.length * 58}vh` }}
      aria-label={copy.ui.servicesLabel}
    >
      <div className="sticky top-[4.25rem] flex h-[calc(100svh-4.25rem)] flex-col pt-2 pb-3 md:pt-3 md:pb-3">
        <div className="ai-wrap flex min-h-0 w-full flex-1 flex-col">
          <div className="shrink-0">
            <ServicesIntro copy={copy} />
          </div>
          <div className="mb-2 mt-[22px] flex items-center justify-between gap-3 md:mb-3 md:mt-[22px]">
            <p className="font-mono text-xs tracking-[0.16em] text-[#B94335]">
              {service.index} / {String(services.length).padStart(2, '0')}
            </p>
            <div className="flex gap-1.5" role="tablist" aria-label={copy.ui.serviceProgress}>
              {services.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={index === active}
                  aria-label={item.title}
                  onClick={() => jumpTo(index)}
                  className={`h-1.5 rounded-full transition-all ${index === active ? 'w-7 bg-[#0C3F34]' : 'w-2.5 bg-[#E3EBE7]'}`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E3EBE7] bg-white text-[#0C3F34] disabled:opacity-35"
                onClick={() => jumpTo(active - 1)}
                disabled={active === 0}
                aria-label={copy.ui.previousService}
              >
                ←
              </button>
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E3EBE7] bg-white text-[#0C3F34] disabled:opacity-35"
                onClick={() => jumpTo(active + 1)}
                disabled={active === services.length - 1}
                aria-label={copy.ui.nextService}
              >
                →
              </button>
            </div>
          </div>

          <div ref={viewportRef} className="min-h-0 flex-1 overflow-clip" aria-live="polite">
            <motion.div
              className="flex h-full"
              style={{ width: `${services.length * 100}%` }}
              animate={{ x: `${(-active * 100) / services.length}%` }}
              transition={{ duration: 0.55, ease }}
            >
              {services.map((item) => (
                <div key={item.id} className="flex h-full shrink-0 items-start" style={{ width: `${100 / services.length}%` }}>
                  <ServicePanel service={item} fill copy={copy} />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ServicesSection() {
  const reduce = useReducedMotion();
  const { copy } = useAiLang();

  return (
    <section id="services" className="border-b border-[#E3EBE7] py-12 md:py-16">
      {reduce ? (
        <div className="ai-wrap">
          <Reveal>
            <ServicesIntro copy={copy} />
          </Reveal>
          <StaticServices copy={copy} />
        </div>
      ) : (
        <ScrollServices />
      )}
    </section>
  );
}
