import { Check } from 'lucide-react';
import { useState } from 'react';
import { PROCESS_STEPS } from '../data/consultancyData';

export function ProcessSection() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  return (
    <section id="process" className="border-b border-slate-800/80 bg-[#060D1A] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-cyan-400">
              How We Work
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
              A disciplined three-stage timeline from audit to scale.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-300">
            Predictable milestones, weekly staging visibility, and clean engineering handovers—structured to minimise operational disruption across UK teams.
          </p>
        </div>

        {/* Interactive Phase Selector Bar (accessible buttons for quick focus) */}
        <div className="mt-10 flex flex-wrap items-center gap-2 border-b border-slate-800/80 pb-6">
          {PROCESS_STEPS.map((item, idx) => {
            const isActive = idx === activeStepIndex;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveStepIndex(idx)}
                className={`inline-flex min-h-10 items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium transition-[background-color,color,border-color] duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                  isActive
                    ? 'border border-cyan-400/60 bg-cyan-400/15 text-cyan-200'
                    : 'border border-slate-800 bg-navy-900 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                <span className="font-mono tabular-nums text-cyan-400">{item.step}</span>
                <span>{item.title}</span>
              </button>
            );
          })}
        </div>

        {/* 3-Step Responsive Timeline */}
        <div className="relative mt-10">
          {/* Desktop horizontal connector rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 right-12 left-12 hidden h-px bg-slate-800 lg:block"
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PROCESS_STEPS.map((step, idx) => {
              const isSelected = idx === activeStepIndex;
              return (
                <article
                  key={step.step}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`relative flex cursor-pointer flex-col justify-between rounded-xl border p-7 transition-[transform,border-color,background-color] duration-200 hover:-translate-y-1 ${
                    isSelected
                      ? 'border-cyan-400/55 bg-navy-850'
                      : 'border-slate-800/90 bg-navy-900 hover:border-slate-700'
                  }`}
                >
                  <div>
                    {/* Step Node & Timeframe */}
                    <div className="flex items-center justify-between gap-4">
                      <div
                        className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-lg border font-mono text-sm font-semibold tabular-nums transition-colors duration-200 ${
                          isSelected
                            ? 'border-cyan-400 bg-cyan-400 text-[#060D1A]'
                            : 'border-slate-blue-700 bg-navy-950 text-cyan-400'
                        }`}
                      >
                        {step.step}
                      </div>

                      <div className="text-right">
                        <span className="block text-xs text-slate-400">{step.phase}</span>
                        <span className="font-mono text-xs font-medium text-cyan-300 tabular-nums">
                          {step.timeframe}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-6 text-xl font-semibold tracking-tight text-white">
                      {step.step}. {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {step.summary}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-slate-800/90 pt-5">
                      {step.deliverables.map((deliverable) => (
                        <li
                          key={deliverable}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400"
                            aria-hidden="true"
                          />
                          <span>{deliverable}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 border-t border-slate-800/90 pt-4 text-xs text-slate-400">
                    <span className="font-medium text-slate-200">Milestone gate:</span>{' '}
                    {step.checkpoint}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
