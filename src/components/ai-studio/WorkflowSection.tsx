'use client';

import { useEffect, useState } from 'react';
import DeployPipeline from '@/components/ui/deploy-pipeline';
import { useAiLang } from './AiLang';
import WhatsAppCta from './WhatsAppCta';

function KindBadge({ kind, existingLabel, proposedLabel }: { kind: 'existing' | 'proposed'; existingLabel: string; proposedLabel: string }) {
  const existing = kind === 'existing';
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] ${
        existing ? 'border-[#0C3F34] text-[#0C3F34]' : 'border-[#B94335] text-[#B94335]'
      }`}
    >
      {existing ? existingLabel : proposedLabel}
    </span>
  );
}

function Diagram({
  steps,
  active,
}: {
  steps: string[];
  active: number;
}) {
  return (
    <ol className="space-y-0">
      {steps.map((step, i) => {
        const done = i < active;
        const current = i === active;
        return (
          <li key={step} className="flex gap-3">
            <div className="flex w-5 flex-col items-center">
              <span
                className={`ai-node mt-1 flex h-5 w-5 items-center justify-center rounded-full border text-[0.6rem] ${
                  current
                    ? 'border-[#0C3F34] bg-[#0C3F34] text-white'
                    : done
                      ? 'border-[#1F6A56] bg-[#F4F8F6] text-[#0C3F34]'
                      : 'border-[#E3EBE7] bg-white text-[#5F6F69]'
                }`}
              >
                {done ? '✓' : i + 1}
              </span>
              {i < steps.length - 1 && (
                <span
                  className={`ai-line-draw my-1 w-px flex-1 ${done || current ? 'bg-[#1F6A56]' : 'bg-[#E3EBE7]'}`}
                  style={{ minHeight: 14 }}
                />
              )}
            </div>
            <p
              className={`pb-3 text-[0.82rem] leading-snug ${
                current ? 'font-semibold text-[#12201C]' : done ? 'text-[#0C3F34]' : 'text-[#5F6F69]'
              }`}
            >
              {step}
            </p>
          </li>
        );
      })}
    </ol>
  );
}

export default function WorkflowSection() {
  const { copy } = useAiLang();
  const workflows = copy.workflows;
  const [demoIndex, setDemoIndex] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const demo = workflows[demoIndex];

  const stepNotes = demo.notes;

  useEffect(() => {
    setActiveStep(0);
  }, [demoIndex]);

  return (
    <section id="workflows" className="border-b border-[#E3EBE7] bg-[#F4F8F6] py-20 md:py-28">
      <div className="ai-wrap">
        <p className="ai-kicker">{copy.ui.workflowsKicker}</p>
        <h2 className="ai-display mt-4 max-w-3xl text-[2rem] font-semibold leading-[1.1] md:text-[2.75rem]">
          {copy.ui.workflowsHeading}
        </h2>
        <p className="mt-5 max-w-2xl text-[#5F6F69]">{copy.ui.workflowsLede}</p>

        <div className="mt-8 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label={copy.ui.workflowsLabel}>
          {workflows.map((item, i) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={i === demoIndex}
              onClick={() => setDemoIndex(i)}
              className={`shrink-0 rounded-2xl border px-3 py-2 text-left text-[0.78rem] ${
                i === demoIndex
                  ? 'border-[#0C3F34] bg-[#0C3F34] text-white'
                  : 'border-[#E3EBE7] bg-white text-[#5F6F69] hover:border-[#0C3F34]'
              }`}
            >
              <span className="block font-mono text-[0.65rem] opacity-80">{item.index}</span>
              {item.name}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(240px,320px)_1fr] lg:items-start">
          <aside className="ai-card border border-[#E3EBE7] bg-white p-5 lg:sticky lg:top-24">
            <KindBadge kind={demo.kind} existingLabel={copy.ui.existingWorkflow} proposedLabel={copy.ui.proposedWorkflow} />
            <h3 className="ai-display mt-4 text-xl font-semibold">{demo.name}</h3>
            <p className="mt-2 text-xs text-[#5F6F69]">{demo.industry}</p>
            <div className="mt-5 max-h-[58vh] overflow-y-auto pr-1">
              <Diagram steps={demo.steps} active={activeStep} />
            </div>
            <div className="mt-4 border-t border-[#E3EBE7] pt-4">
              <p className="text-[0.7rem] uppercase tracking-[0.16em] text-[#5F6F69]">{copy.ui.currentStage}</p>
              <p className="mt-1 text-sm font-medium text-[#12201C]">{demo.steps[activeStep]}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#5F6F69]">{demo.notes[activeStep]}</p>
            </div>
          </aside>

          <div>
            <div className="ai-card border border-[#E3EBE7] bg-white p-6 md:p-8">
              <p className="ai-kicker">{copy.ui.businessProblem}</p>
              <p className="mt-3 text-lg leading-relaxed text-[#12201C]">{demo.problem}</p>
              {demo.caution && <p className="mt-4 text-sm leading-relaxed text-[#B94335]">{demo.caution}</p>}
            </div>

            <div className="ai-card ai-pipeline mt-6 overflow-hidden border border-[#E3EBE7] bg-white p-3 md:p-5">
              <DeployPipeline
                key={`${copy.lang}-${demo.id}`}
                workflowId={demo.id}
                index={demo.index}
                name={demo.name}
                steps={demo.steps}
                stepNotes={stepNotes}
                activeStep={activeStep}
                onStepChange={setActiveStep}
                stageLabels={
                  copy.lang === 'ta'
                    ? ({
                        'lead-processing': ['நுழைவு', 'சரிபார்', 'CRM'],
                        'social-pipeline': ['திட்டம்', 'உருவாக்கு', 'பதிவு'],
                        prospecting: ['தேடல்', 'ஆய்வு', 'ஏற்றுமதி'],
                        'invoice-reconciliation': ['வரவு', 'சரிபார்', 'அறிக்கை'],
                        'enquiry-appointments': ['விசாரணை', 'முன்பதிவு', 'நினைவூட்டல்'],
                        onboarding: ['ஒப்புதல்', 'ஆவணம்', 'நிறைவு'],
                      }[demo.id] as [string, string, string] | undefined)
                    : undefined
                }
                runLabel={`${copy.ui.runWorkflow} ${demo.name}`}
                backLabel={copy.ui.stepBack}
                runText={copy.ui.runKey}
                backText={copy.ui.backKey}
              />
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="ai-card border border-[#E3EBE7] bg-white p-5">
                <p className="ai-kicker">{copy.ui.inputs}</p>
                <ul className="mt-3 space-y-2 text-sm text-[#5F6F69]">
                  {demo.inputs.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="ai-card border border-[#E3EBE7] bg-white p-5">
                <p className="ai-kicker">{copy.ui.outputs}</p>
                <ul className="mt-3 space-y-2 text-sm text-[#5F6F69]">
                  {demo.outputs.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="ai-card mt-8 divide-y divide-[#E3EBE7] overflow-hidden border border-[#E3EBE7] bg-white">
              {demo.steps.map((step, i) => (
                <article
                  key={`${demo.id}-${step}`}
                  className={`px-5 py-4 transition-colors ${i === activeStep ? 'bg-[#F4F8F6]' : 'bg-white'}`}
                >
                  <button
                    type="button"
                    className="w-full text-left"
                    onClick={() => setActiveStep(i)}
                  >
                  <div className="flex items-baseline gap-3">
                    <p className="font-mono text-xs text-[#B94335]">{String(i + 1).padStart(2, '0')}</p>
                    <h4 className="ai-display text-lg font-semibold">{step}</h4>
                  </div>
                  <p className="mt-1 pl-8 text-sm leading-relaxed text-[#5F6F69]">
                    {demo.notes[i]}
                  </p>
                  </button>
                </article>
              ))}
            </div>

            <div className="ai-card mt-8 border border-[#E3EBE7] bg-white p-6 md:p-8">
              <p className="ai-kicker">{copy.ui.howFlowWorks}</p>
              <ul className="mt-4 space-y-4">
                {demo.explanations.map((item) => (
                  <li key={item.title}>
                    <p className="font-medium text-[#12201C]">{item.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#5F6F69]">{item.body}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-[#E3EBE7] pt-5 text-[#12201C]">
                <span className="text-[#5F6F69]">{copy.ui.outcome} </span>
                {demo.outcome}
              </p>
              <WhatsAppCta message={copy.wa.workflow(demo.name)} className="ai-btn ai-btn-primary mt-6">
                {copy.ui.buildSimilar}
              </WhatsAppCta>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
