'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useAiLang } from './AiLang';

type StuckItem = {
  title: string;
  line: string;
};

export default function StuckCarousel({ items }: { items: readonly StuckItem[] }) {
  const reduce = useReducedMotion();
  const { copy } = useAiLang();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef(0);
  const hoverPausedRef = useRef(false);
  const userPausedRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartX = useRef(0);
  const dragStartOffset = useRef(0);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    userPausedRef.current = userPaused;
  }, [userPaused]);

  useEffect(() => {
    if (reduce) return;
    const track = trackRef.current;
    if (!track) return;

    let frame = 0;
    let last = performance.now();
    const speed = 42;

    const loopWidth = () => track.scrollWidth / 2;

    const tick = (now: number) => {
      const dt = Math.min(32, now - last);
      last = now;
      const paused = hoverPausedRef.current || userPausedRef.current;
      if (!paused && !draggingRef.current && !document.hidden) {
        offsetRef.current -= (speed * dt) / 1000;
        const width = loopWidth();
        if (width > 0 && offsetRef.current <= -width) offsetRef.current += width;
      }
      track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      frame = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      last = performance.now();
    };

    document.addEventListener('visibilitychange', onVisibility);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reduce, items.length]);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    draggingRef.current = true;
    dragStartX.current = event.clientX;
    dragStartOffset.current = offsetRef.current;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || reduce) return;
    const track = trackRef.current;
    if (!track) return;
    const width = track.scrollWidth / 2;
    let next = dragStartOffset.current + (event.clientX - dragStartX.current);
    if (width > 0) {
      while (next <= -width) next += width;
      while (next > 0) next -= width;
    }
    offsetRef.current = next;
    track.style.transform = `translate3d(${next}px, 0, 0)`;
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const cards = reduce ? items : [...items, ...items];

  return (
    <div className="mt-16">
      <div className="flex items-end justify-between gap-4">
        <p className="ai-kicker">{copy.ui.stuck}</p>
        {!reduce ? (
          <button
            type="button"
            className="hidden rounded-full border border-[#E3EBE7] bg-white px-3 py-2 text-xs font-semibold tracking-[0.08em] text-[#0C3F34] md:inline-flex"
            aria-pressed={userPaused}
            onClick={() => setUserPaused((value) => !value)}
          >
            {userPaused ? copy.ui.play : copy.ui.pause}
          </button>
        ) : null}
      </div>

      {reduce ? (
        <div className="mt-6 flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory">
          {items.map((item, index) => (
            <StuckCard key={item.title} item={item} index={index} />
          ))}
        </div>
      ) : (
        <div
          className="ai-stuck-marquee mt-6"
          onMouseEnter={() => {
            hoverPausedRef.current = true;
          }}
          onMouseLeave={() => {
            hoverPausedRef.current = false;
          }}
        >
          <div
            ref={trackRef}
            className="ai-stuck-track"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            {cards.map((item, index) => (
              <StuckCard
                key={`${item.title}-${index}`}
                item={item}
                index={index % items.length}
                decorative={index >= items.length}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function StuckCard({
  item,
  index,
  decorative = false,
}: {
  item: StuckItem;
  index: number;
  decorative?: boolean;
}) {
  return (
    <article className="ai-stuck-card snap-start" aria-hidden={decorative || undefined}>
      <p className="ai-display text-sm font-semibold text-[#1F6A56]">{String(index + 1).padStart(2, '0')}</p>
      <h3 className="ai-display mt-4 text-xl font-semibold leading-tight text-[#12201C]">{item.title}</h3>
      <p className="mt-2 text-sm leading-snug text-[#5F6F69]">{item.line}</p>
    </article>
  );
}
