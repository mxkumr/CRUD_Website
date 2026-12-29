'use client';

import { type CSSProperties, useEffect, useRef, useState } from 'react';
import {
  Box,
  Cursor,
  curve,
  Glow,
  Plate,
  Press,
  path,
  playSound,
  Ripple,
  Signal,
  useDemoTap,
  type Vec3,
} from 'react-isokit';
import { Callout } from 'react-isokit/drafting';
import 'react-isokit/styles.css';
import './deploy-pipeline-utils/deploy-pipeline.css';

type StageId = 'intake' | 'process' | 'review';
type Slot = { id: StageId; x: number; label: string };
type Kind = 'run' | 'back' | 'start';
type Status = 'idle' | 'run' | 'ok' | 'on';
type Run = {
  id: number;
  kind: Kind | null;
  step: number;
  from: number;
  to: number;
};

export type DeployPipelineProps = {
  workflowId: string;
  index: string;
  name: string;
  steps: string[];
  stepNotes: string[];
  activeStep: number;
  onStepChange: (step: number) => void;
  stageLabels?: readonly [string, string, string];
  runLabel?: string;
  backLabel?: string;
  runText?: string;
  backText?: string;
};

const BASE = { x: 0, y: 0, z: 0, w: 184, d: 116, h: 8 };
const ST = { y: 12, z: BASE.h, w: 44, d: 34, h: 46 };
const LID = ST.z + ST.h;
const MID = ST.y + ST.d / 2;
const GLAND = { w: 6, d: 6, h: 3 };
const RUN_KEY = { x: 12, y: 66, z: BASE.h, w: 78, d: 36, h: 7 };
const BACK_KEY = { x: 104, y: 70, z: BASE.h, w: 68, d: 28, h: 6 };
const SIGNAL_MS = 780;
const TRACE_MS = 640;
const STEP_MS = 1600;
const LAMP_MS = 180;
const FAN_BLADES = [0, 90, 180, 270] as const;
const ARM = { x: 30, y: 30.5, length: 6.5 };
const PLATE_STYLE = { '--lamp': `${LAMP_MS}ms` } as CSSProperties;
const CHECK = 'M0 3l2.2 2.2L6.6 .8';
const BACK = 'M5.5 1.2H2.4a2 2 0 0 0 0 4h4.2M3.6 0L2.4 1.2l1.2 1.2';

const STAGE_LABELS: Record<string, readonly [string, string, string]> = {
  'lead-processing': ['INTAKE', 'CHECK', 'CRM'],
  'social-pipeline': ['PLAN', 'MAKE', 'POST'],
  prospecting: ['SEARCH', 'COLLECT', 'EXPORT'],
  'invoice-reconciliation': ['CAPTURE', 'MATCH', 'POST'],
  'enquiry-appointments': ['INTAKE', 'BOOK', 'REMIND'],
  onboarding: ['START', 'DOCS', 'READY'],
};

const short = (value: string, max = 10) => (value.length > max ? `${value.slice(0, max - 1)}…` : value);

const stageIndex = (step: number, total: number) => {
  if (total <= 1) return 0;
  return Math.min(2, Math.floor((step / (total - 1)) * 2.999));
};

const out = (x: number) => x + ST.w - 7;
const into = (x: number) => x + 7;
const cable = (x: number, next: number): Vec3[] =>
  curve(
    [out(x), MID, LID + GLAND.h],
    [out(x) + 7, MID, LID + 16],
    [into(next) - 7, MID, LID + 16],
    [into(next), MID, LID + GLAND.h],
    32,
  );

const BUS_Y = ST.y + ST.d + 10;
const trace = (from: number, y: number, to: number): Vec3[] => [
  [from, y, BASE.h],
  [from, BUS_Y, BASE.h],
  [to, BUS_Y, BASE.h],
  [to, ST.y + ST.d, BASE.h],
];
const groove = (points: readonly Vec3[]) => `M${points.map(([x, y]) => `${x} ${y}`).join('L')}`;

function statusOf(station: number, step: number, total: number, playing: boolean): Status {
  const current = stageIndex(step, total);
  const last = station === 2;
  if (step >= total - 1 && !playing) return last ? 'on' : 'ok';
  if (station < current) return 'ok';
  if (station === current) return playing ? 'run' : step === 0 && !playing ? 'idle' : last ? 'on' : 'ok';
  return 'idle';
}

function TopMark({ stage }: { stage: StageId }) {
  const cx = ST.w / 2;
  const cy = ST.d / 2;
  if (stage === 'intake')
    return (
      <g transform={`translate(${cx} ${cy})`}>
        <circle className="ik-well" r={8} />
        <g className="dp-fan ik-loop">
          {FAN_BLADES.map((turn) => (
            <path
              key={turn}
              className="ik-line"
              d="M1.8 .6Q4.4-2.8 6.9-1.4"
              transform={`rotate(${turn})`}
            />
          ))}
        </g>
        <circle className="ik-face ik-top" r={2.2} />
      </g>
    );
  if (stage === 'process')
    return (
      <g transform={`translate(${cx} ${cy})`}>
        <circle className="ik-detail" r={7.5} />
        <path className="ik-detail" d={CHECK} transform="translate(-3.3 -3)" />
      </g>
    );
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <path
        className="ik-detail"
        d="M-6.5 1v5.5h13V1M0 3.5v-10M-3.5-3L0-6.5 3.5-3"
      />
    </g>
  );
}

export default function DeployPipeline({
  workflowId,
  index,
  name,
  steps,
  stepNotes,
  activeStep,
  onStepChange,
  stageLabels,
  runLabel,
  backLabel,
  runText = 'RUN',
  backText = 'BACK',
}: DeployPipelineProps) {
  const total = Math.max(steps.length, 1);
  const labels = stageLabels ?? STAGE_LABELS[workflowId] ?? [
    short(steps[0] ?? 'START', 8).toUpperCase(),
    short(steps[Math.floor(total / 2)] ?? 'WORK', 8).toUpperCase(),
    short(steps[total - 1] ?? 'DONE', 8).toUpperCase(),
  ];
  const stages: readonly Slot[] = [
    { id: 'intake', x: 10, label: labels[0] },
    { id: 'process', x: 70, label: labels[1] },
    { id: 'review', x: 130, label: labels[2] },
  ];
  const first = stages[0];
  const last = stages[2];
  const cables = stages.slice(0, -1).flatMap((stage, i) => {
    const next = stages[i + 1];
    return next ? [cable(stage.x, next.x)] : [];
  });
  const runTrace = trace(RUN_KEY.x + 60, RUN_KEY.y, first.x + ST.w / 2);
  const backTrace = trace(BACK_KEY.x + 12, BACK_KEY.y, last.x + ST.w / 2);

  const [run, setRun] = useState<Run>({ id: 0, kind: null, step: activeStep, from: 0, to: 0 });
  const [touched, setTouched] = useState(false);
  const timers = useRef<number[]>([]);
  const stop = useRef(() => {});
  const stopMotor = useRef(() => {});
  const expectedStep = useRef(activeStep);
  const playing = run.kind === 'run' && run.step < total;
  const emitStep = (step: number) => {
    if (step === activeStep) return;
    expectedStep.current = step;
    onStepChange(step);
  };

  const clear = () => {
    for (const timer of timers.current) window.clearTimeout(timer);
    timers.current = [];
  };

  useEffect(
    () => () => {
      for (const timer of timers.current) window.clearTimeout(timer);
      stop.current();
      stopMotor.current();
    },
    [],
  );

  useEffect(() => {
    if (expectedStep.current === activeStep) return;
    expectedStep.current = activeStep;
    clear();
    stop.current();
    stopMotor.current();
    setRun((current) =>
      current.to === activeStep && current.kind !== 'run'
        ? current
        : { ...current, kind: null, step: activeStep, from: activeStep, to: activeStep },
    );
  }, [activeStep]);

  const startRun = (audible: boolean) => {
    const id = run.id + 1;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    clear();
    stop.current();
    stopMotor.current();
    setRun({ id, kind: 'run', step: 0, from: 0, to: total - 1 });
    emitStep(0);

    if (reduce) {
      setRun({ id, kind: null, step: total - 1, from: 0, to: total - 1 });
      emitStep(total - 1);
      return;
    }

    if (audible) stopMotor.current = playSound('motor', { duration: (STEP_MS * total) / 1000 });

    for (let i = 1; i < total; i += 1) {
      timers.current.push(
        window.setTimeout(() => {
          setRun((current) => (current.id === id ? { ...current, step: i } : current));
          emitStep(i);
          if (!audible) return;
          stop.current();
          if (stageIndex(i, total) !== stageIndex(i - 1, total)) stop.current = playSound('relay');
          else stop.current = playSound('process');
        }, STEP_MS * i),
      );
    }

    timers.current.push(
      window.setTimeout(() => {
        setRun((current) => (current.id === id ? { ...current, kind: null, step: total - 1, from: total - 1, to: total - 1 } : current));
        emitStep(total - 1);
        if (audible) {
          stop.current();
          stop.current = playSound('success');
        }
      }, STEP_MS * total),
    );
  };

  const stepBack = () => {
    clear();
    stop.current();
    stopMotor.current();
    const next = Math.max(0, activeStep - 1);
    setTouched(true);
    setRun((current) => ({ id: current.id + 1, kind: next === activeStep ? 'start' : 'back', step: next, from: activeStep, to: next }));
    emitStep(next);
    if (next !== activeStep) stop.current = playSound('whoosh');
  };

  const {
    ref: demoAnchor,
    phase,
    dismiss,
    plate,
  } = useDemoTap(
    () => {
      if (run.kind === null && activeStep === 0) startRun(false);
    },
    { delay: 700 },
  );

  const press = (action: () => void) => {
    dismiss();
    setTouched(true);
    action();
  };

  const shownStep = Math.min(Math.max(activeStep, 0), total - 1);
  const shownLabel = steps[shownStep] ?? name;
  const shownNote = stepNotes[shownStep] ?? '';
  const currentStation = stageIndex(shownStep, total);
  const finished = !playing && shownStep >= total - 1;
  const steppedBack = run.kind === 'back';

  const readout = playing
    ? `running · ${shownLabel}`
    : finished
      ? `complete · ${shownLabel}`
      : steppedBack
        ? `stepped back · ${shownLabel}`
        : `ready · ${shownLabel}`;

  return (
    <Plate
      {...plate}
      fig={`${index} · ${String(shownStep + 1).padStart(2, '0')}`}
      name={
        <span className="ai-pipeline-step">
          <span className="ai-pipeline-step-title">{shownLabel}</span>
          {shownNote ? <span className="ai-pipeline-step-note">{shownNote}</span> : null}
        </span>
      }
      hint={playing ? 'Running the flow' : 'Press run'}
      readout={readout}
      className="fig-deploy-pipeline"
      style={PLATE_STYLE}
      data-kind={run.kind ?? 'idle'}
      theme="light"
      credit={false}
      fit={[BASE, { x: first.x, y: ST.y, z: 0, w: 164, d: ST.d, h: LID + 16 }]}
      aspect={1.3}
      label={`${name}. An isometric pipeline of three stages, ${labels.join(', ')}. Press run to move this workflow through every stage, or step back to the previous stage.`}
    >
      <g ref={demoAnchor}>
        <Box
          {...BASE}
          r={10}
          top={
            <>
              <path className="ik-detail" d={groove(runTrace)} />
              <path className="ik-detail" d={groove(backTrace)} />
              {[
                [6, 6],
                [BASE.w - 6, 6],
                [6, BASE.d - 6],
                [BASE.w - 6, BASE.d - 6],
              ].map(([x, y]) => (
                <circle
                  key={`${x}-${y}`}
                  className="ik-detail"
                  cx={x}
                  cy={y}
                  r={1.8}
                />
              ))}
            </>
          }
          front={Array.from({ length: 8 }, (_, k) => (
            <path
              key={k}
              className="ik-detail"
              d={`M${BASE.w - 40 + k * 3.4} 2.5v3`}
            />
          ))}
        />

        {stages.map((stage, i) => {
          const status = statusOf(i, shownStep, total, playing);
          const review = stage.id === 'review';
          const stationStep =
            i === 0 ? steps[0] : i === 1 ? steps[Math.floor((total - 1) / 2)] : steps[total - 1];
          const screenTitle = i === currentStation ? shownLabel : stationStep ?? stage.label;
          return (
            <g key={stage.id}>
              <g className="dp-stage" data-s={status}>
                <Box
                  x={stage.x}
                  {...ST}
                  r={5}
                  top={<TopMark stage={stage.id} />}
                  front={
                    <>
                      <rect
                        className="ik-screen"
                        x={4}
                        y={4}
                        width={36}
                        height={20}
                        rx={2.5}
                      />
                      <g
                        key={`${run.id}-${status}-${shownStep}`}
                        className="ik-enter"
                      >
                        <text
                          className="ik-screen-text ik-dim"
                          x={7.5}
                          y={10.8}
                          fontSize={5.2}
                        >
                          {short(screenTitle, 11)}
                        </text>
                        {review && steppedBack ? (
                          <path
                            className="ik-screen-line"
                            d={BACK}
                            transform="translate(23 6.2) scale(.8)"
                          />
                        ) : null}
                        {status === 'run' ? (
                          <g className="dp-busy ik-loop">
                            {[0, 1, 2].map((k) => (
                              <rect
                                key={k}
                                className="dp-pip"
                                x={7.5 + k * 5}
                                y={16.4}
                                width={3}
                                height={3}
                                rx={0.6}
                                style={{ animationDelay: `${k * 90}ms` }}
                              />
                            ))}
                          </g>
                        ) : review && finished ? (
                          <text
                            className="ik-screen-text"
                            x={7.5}
                            y={20.6}
                            fontSize={6.2}
                          >
                            done
                          </text>
                        ) : status === 'ok' || status === 'on' ? (
                          <>
                            <path
                              className="ik-screen-line"
                              d={CHECK}
                              transform="translate(7.5 15.2)"
                            />
                            <text
                              className="ik-screen-text"
                              x={17}
                              y={20.6}
                              fontSize={6.6}
                            >
                              ok
                            </text>
                          </>
                        ) : (
                          <text
                            className="ik-screen-text ik-dim"
                            x={7.5}
                            y={20.6}
                            fontSize={6.6}
                          >
                            idle
                          </text>
                        )}
                      </g>
                      <Glow
                        on={status === 'run' || status === 'on'}
                        className="dp-glow"
                      >
                        <circle
                          className="dp-light ik-loop"
                          cx={7}
                          cy={30.5}
                          r={2}
                        />
                      </Glow>
                      <text className="ik-label dp-name" x={12} y={32.6}>
                        {stage.label}
                      </text>
                      {review ? (
                        <>
                          <path
                            className="ik-detail"
                            d={`M${ARM.x + ARM.length + 1.2} ${ARM.y - 2.4}v4.8`}
                          />
                          <g transform={`translate(${ARM.x} ${ARM.y})`}>
                            <g className="dp-arm">
                              <path
                                className="ik-line"
                                d={`M0 0h${ARM.length}`}
                              />
                            </g>
                            <circle className="ik-fill" r={1} />
                          </g>
                        </>
                      ) : null}
                      {Array.from({ length: 10 }, (_, k) => (
                        <path
                          key={k}
                          className="ik-detail"
                          d={`M${6 + k * 3.6} 37.5v4.5`}
                        />
                      ))}
                    </>
                  }
                  side={
                    <>
                      {Array.from({ length: 3 }, (_, k) => (
                        <path
                          key={k}
                          className="ik-detail"
                          d={`M${4 + k * 3.4} 10v26`}
                        />
                      ))}
                      {review ? (
                        <rect
                          className="ik-well"
                          x={20}
                          y={20}
                          width={8}
                          height={6}
                          rx={1.2}
                        />
                      ) : null}
                    </>
                  }
                />
              </g>
              {i > 0 ? (
                <Box
                  x={into(stage.x) - GLAND.w / 2}
                  y={MID - GLAND.d / 2}
                  z={LID}
                  {...GLAND}
                  r={1.5}
                />
              ) : null}
              {!review ? (
                <Box
                  x={out(stage.x) - GLAND.w / 2}
                  y={MID - GLAND.d / 2}
                  z={LID}
                  {...GLAND}
                  r={1.5}
                />
              ) : null}
            </g>
          );
        })}

        {cables.map((points, i) => (
          <g key={`cable-${points.length}-${i}`}>
            <path className="ik-line dp-cable" d={path(points)} />
            {playing && currentStation > i ? (
              <Signal
                key={`s-${run.id}-${i}`}
                points={points}
                duration={SIGNAL_MS}
              />
            ) : null}
          </g>
        ))}

        {playing ? (
          <Signal
            key={`d-${run.id}`}
            points={runTrace}
            duration={TRACE_MS}
          />
        ) : null}
        {run.kind === 'back' ? (
          <Signal
            key={`r-${run.id}`}
            points={backTrace}
            duration={TRACE_MS}
          />
        ) : null}

        {!touched &&
        run.kind === null &&
        activeStep === 0 &&
        phase !== 'aim' &&
        phase !== 'press' ? (
          <Ripple {...RUN_KEY} r={6} />
        ) : null}
        <Press
          label={runLabel ?? `Run ${name}`}
          material="plastic"
          onPress={() => press(() => startRun(true))}
          data-hot={run.kind === null && activeStep === 0}
        >
          <g>
            <Box
              {...RUN_KEY}
              r={6}
              top={
                <>
                  <text className="ik-label dp-key" x={10} y={21}>
                    {runText}
                  </text>
                  <path
                    className="ik-detail ik-thick"
                    d="M0 6h12M7 1l5 5-5 5"
                    transform={`translate(${RUN_KEY.w - 22} 12.5)`}
                  />
                </>
              }
            />
          </g>
        </Press>
        <Press
          label={backLabel ?? 'Step back to the previous stage'}
          material="plastic"
          onPress={() => press(stepBack)}
        >
          <g>
            <Box
              {...BACK_KEY}
              r={5}
              top={
                <>
                  <path
                    className="ik-detail ik-thick"
                    d={BACK}
                    transform="translate(8 10.5) scale(1.3)"
                  />
                  <text className="ik-label dp-key-small" x={22} y={17.2}>
                    {backText}
                  </text>
                </>
              }
            />
          </g>
        </Press>

        <Callout
          at={[last.x + ST.w, ST.y + ST.d, LID]}
          dx={24}
          dy={-20}
          label={`${String(shownStep + 1).padStart(2, '0')} · ${short(shownLabel, 16)}`}
        />
        <Cursor
          at={[
            RUN_KEY.x + RUN_KEY.w / 2,
            RUN_KEY.y + RUN_KEY.d / 2,
            RUN_KEY.z + RUN_KEY.h,
          ]}
          phase={phase}
        />
      </g>
    </Plate>
  );
}
