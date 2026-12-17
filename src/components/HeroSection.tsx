import { ArrowRight, Layers } from 'lucide-react';
import { useState } from 'react';
import { PROOF_METRICS } from '../data/consultancyData';

interface HeroSectionProps {
  onBookConsultation: () => void;
  onExploreServices: () => void;
}

export function HeroSection({ onBookConsultation, onExploreServices }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="relative overflow-hidden border-b border-slate-800/80 bg-[#060D1A]">
      {/* Subtle ambient depth gradient aligned with dark-navy / slate-blue palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_75%_15%,rgba(34,211,238,0.08),transparent_65%),radial-gradient(ellipse_60%_50%_at_15%_80%,rgba(22,40,71,0.55),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-6 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:px-10 lg:pt-20 lg:pb-24">
        {/* Two-column Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Proposition & Actions */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium tracking-wide text-cyan-400">
              London &amp; Manchester <span className="mx-2 text-slate-600" aria-hidden="true">·</span> UK Enterprise Consultancy
            </p>

            <h1 className="mt-4 max-w-2xl text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
              Precision data platforms and practical AI for UK enterprises.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-[17px]">
              Datics.co.uk architects governed data warehouses, deterministic AI workflows, and bespoke cloud software that eliminate manual reporting bottlenecks and deliver auditable commercial returns.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookConsultation}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-cyan-400 px-6 py-3 text-sm font-semibold text-[#060D1A] transition-[background-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-cyan-300 active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
              >
                Book a Consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-blue-700 bg-navy-900/80 px-6 py-3 text-sm font-medium text-white transition-[border-color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:border-cyan-400/60 hover:bg-slate-blue-800/70 active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                Explore Services
              </button>
            </div>

            {/* Quiet unboxed compliance & delivery markers */}
            <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-slate-800/80 pt-6 text-xs text-slate-400">
              <span>UK GDPR Aligned</span>
              <span className="text-slate-600" aria-hidden="true">/</span>
              <span>Fixed-Milestone Delivery</span>
              <span className="text-slate-600" aria-hidden="true">/</span>
              <span>Full IP Ownership</span>
            </div>
          </div>

          {/* Right Column: Architectural Visual Showcase */}
          <div className="lg:col-span-6">
            <div className="relative h-72 w-full overflow-hidden rounded-xl border border-slate-800 bg-navy-900 sm:h-96 lg:h-full lg:min-h-[420px]">
              {!imageError ? (
                <>
                  <img
                    src={`${import.meta.env.BASE_URL}src/assets/images/hero_datics_architecture_1797546819090.jpg`}
                    alt="Modern glass and dark steel technology consultancy headquarters in London at dusk"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060D1A]/85 via-[#060D1A]/20 to-transparent"
                  />
                </>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-navy-900 via-slate-blue-800 to-[#060D1A] p-8 text-center">
                  <Layers className="h-10 w-10 text-cyan-400" aria-hidden="true" />
                  <p className="mt-3 font-display text-sm font-semibold text-white">
                    Datics.co.uk Engineering Practice
                  </p>
                  <p className="mt-1 text-xs text-slate-400">London &amp; Manchester Architecture Studio</p>
                </div>
              )}

              <div className="absolute right-0 bottom-0 left-0 flex flex-wrap items-center justify-between gap-2 px-6 py-4 text-xs text-slate-200">
                <span className="font-medium text-white">Data Platforms · AI Automation · Cloud Engineering</span>
                <span className="font-mono text-cyan-300 tabular-nums">UK Delivery</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-800/90 bg-slate-800/80 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {PROOF_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="bg-navy-900/95 p-6 transition-colors duration-150 hover:bg-navy-850"
            >
              <div className="font-mono text-2xl font-medium tracking-tight text-cyan-400 tabular-nums sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1.5 font-display text-sm font-semibold text-white">
                {metric.label}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                {metric.context}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
