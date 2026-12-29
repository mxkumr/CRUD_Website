'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import type { ResearchStat } from '@/lib/ai-studio/content';
import { useAiLang } from './AiLang';

function useInView<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { ref, inView };
}

function useCount(target: number, active: boolean, reduce: boolean | null) {
  const [value, setValue] = useState(reduce ? target : 0);

  useEffect(() => {
    if (reduce) {
      setValue(target);
      return;
    }
    if (!active) return;

    const duration = 1100;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Number((target * eased).toFixed(target % 1 === 0 ? 0 : 1)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, reduce, target]);

  return value;
}

function Ring({ percent, active }: { percent: number; active: boolean }) {
  const radius = 34;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (Math.min(percent, 100) / 100) * circ;

  return (
    <svg viewBox="0 0 88 88" className="h-[88px] w-[88px]" aria-hidden="true">
      <circle cx="44" cy="44" r={radius} fill="none" stroke="#E3EBE7" strokeWidth="7" />
      <circle
        cx="44"
        cy="44"
        r={radius}
        fill="none"
        stroke="#0C3F34"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={active ? offset : circ}
        transform="rotate(-90 44 44)"
        style={{ transition: 'stroke-dashoffset 1.1s cubic-bezier(0.22, 1, 0.36, 1)' }}
      />
    </svg>
  );
}

function Dots({
  filled,
  active,
  tone = 'olive',
}: {
  filled: number;
  active: boolean;
  tone?: 'olive' | 'red';
}) {
  return (
    <div className="grid w-[7.25rem] grid-cols-5 gap-1.5" aria-hidden="true">
      {Array.from({ length: 10 }).map((_, i) => {
        const on = i < filled;
        return (
          <span
            key={i}
            className={`h-3.5 w-3.5 rounded-full border ${
              on
                ? tone === 'red'
                  ? 'border-[#B94335] bg-[#B94335]'
                  : 'border-[#0C3F34] bg-[#0C3F34]'
                : 'border-[#B7C9C2] bg-[#D5E0DB]'
            }`}
            style={{
              opacity: active ? 1 : 0.25,
              transform: active ? 'scale(1)' : 'scale(0.7)',
              transition: `opacity 0.35s ease ${i * 45}ms, transform 0.35s ease ${i * 45}ms, background-color 0.35s ease`,
            }}
          />
        );
      })}
    </div>
  );
}

function Picture({ kind, active, value }: { kind: ResearchStat['picture']; active: boolean; value: number }) {
  if (kind === 'tools') {
    return (
      <div>
        <Dots filled={5} active={active} />
        <p className="mt-2 text-[0.72rem] text-[#5F6F69]">About 5 in 10 firms</p>
      </div>
    );
  }

  if (kind === 'pay') {
    return (
      <div className="flex items-center gap-3">
        <div className="relative">
          <Ring percent={value} active={active} />
          <span className="absolute inset-0 flex items-center justify-center text-[#0C3F34]">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3" y="6" width="18" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
              <path d="M3 10h18" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </span>
        </div>
        <p className="text-[0.72rem] text-[#5F6F69]">Digital payments</p>
      </div>
    );
  }

  if (kind === 'hands') {
    return (
      <div>
        <Dots filled={3} active={active} tone="red" />
        <p className="mt-2 text-[0.72rem] text-[#5F6F69]">About 3 in 10 factories</p>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <div className="relative">
        <Ring percent={value} active={active} />
        <span className="absolute inset-0 flex items-center justify-center text-[0.7rem] font-semibold text-[#0C3F34]">
          few
        </span>
      </div>
      <p className="text-[0.72rem] text-[#5F6F69]">AI across the business</p>
    </div>
  );
}

export default function StatPictures({ stats }: { stats: ResearchStat[] }) {
  const reduce = useReducedMotion();

  return (
    <div className="mt-12 grid gap-4 md:grid-cols-2">
      {stats.map((stat, index) => (
        <StatCard key={stat.plain} stat={stat} delay={index * 80} reduce={reduce} />
      ))}
    </div>
  );
}

function StatCard({
  stat,
  delay,
  reduce,
}: {
  stat: ResearchStat;
  delay: number;
  reduce: boolean | null;
}) {
  const { copy } = useAiLang();
  const { ref, inView } = useInView<HTMLElement>();
  const active = Boolean(reduce) || inView;
  const count = useCount(stat.value, active, reduce);
  const display = stat.value % 1 === 0 ? String(Math.round(count)) : count.toFixed(1);

  return (
    <article
      ref={ref}
      className="ai-card border border-[#E3EBE7] bg-white p-6 md:p-7"
      style={{
        opacity: active ? 1 : 0,
        transform: active ? 'translateY(0)' : 'translateY(16px)',
        transition: `opacity 0.55s ease ${delay}ms, transform 0.55s ease ${delay}ms`,
      }}
    >
      <Picture kind={stat.picture} active={active} value={stat.value} />
      <p className="ai-display mt-5 text-4xl font-semibold text-[#0C3F34] md:text-5xl">
        {display}
        {stat.suffix}
      </p>
      <p className="mt-3 max-w-sm text-[1.02rem] leading-snug text-[#12201C]">{stat.plain}</p>
      <a
        href={stat.href}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-block text-xs text-[#5F6F69] underline decoration-[#E3EBE7] underline-offset-4 hover:text-[#0C3F34]"
      >
        {copy.ui.source}: {stat.source}
      </a>
    </article>
  );
}
