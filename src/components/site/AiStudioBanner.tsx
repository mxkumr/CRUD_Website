import Link from 'next/link';
import Magnetic from './Magnetic';

export default function AiStudioBanner() {
  return (
    <section className="border-y border-line bg-ink-soft px-5 py-16 md:px-10 md:py-24" aria-labelledby="ai-studio-banner-title">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div>
          <p className="mb-5 flex items-center gap-3 font-display text-xs uppercase tracking-[0.3em] text-bone-dim">
            <span className="h-px w-8 bg-volt" />
            New from CRUD Studio
          </p>
          <h2
            id="ai-studio-banner-title"
            className="max-w-3xl font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-bone md:text-6xl"
          >
            CRUD AI <span className="font-serif font-normal normal-case italic text-volt">&amp;</span> Automations
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-bone-dim md:text-lg">
            Business process automation for Indian teams. Connect the tools you already use, remove repetitive work, and keep people in control of the decisions that matter.
          </p>
        </div>
        <div className="flex flex-col items-start gap-4 lg:items-end">
          <Magnetic strength={0.3}>
            <Link
              href="/ai-studio/in"
              data-cursor="hover"
              className="inline-flex rounded-full bg-volt px-8 py-4 font-display text-sm font-semibold uppercase tracking-wider text-ink transition-colors hover:bg-bone"
            >
              Explore AI &amp; Automations
            </Link>
          </Magnetic>
          <p className="font-display text-xs uppercase tracking-[0.22em] text-bone-dim">India · WhatsApp consultation</p>
        </div>
      </div>
    </section>
  );
}
