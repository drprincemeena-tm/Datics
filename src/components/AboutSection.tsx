import { ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { APPROACH_PILLARS } from '../data/consultancyData';

export function AboutSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="about" className="border-b border-slate-800/80 bg-navy-900/55 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Consultancy Image */}
          <div className="flex flex-col lg:col-span-5">
            <div className="relative h-72 flex-1 overflow-hidden rounded-xl border border-slate-800 bg-navy-950 sm:h-96 lg:min-h-[440px]">
              {!imageError ? (
                <>
                  <img
                    src={`${import.meta.env.BASE_URL}src/assets/images/about_london_consultancy_1797546820471.jpg`}
                    alt="Datics senior engineering briefing room overlooking central London at dusk"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060D1A]/80 via-transparent to-transparent"
                  />
                </>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-navy-900 via-slate-blue-800 to-[#060D1A] p-8 text-center">
                  <ShieldCheck className="h-10 w-10 text-cyan-400" aria-hidden="true" />
                  <p className="mt-3 font-display text-sm font-semibold text-white">
                    UK Enterprise Governance
                  </p>
                  <p className="mt-1 text-xs text-slate-400">London &amp; Manchester Delivery Teams</p>
                </div>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <span>London &amp; Manchester Principal Teams</span>
              <span className="font-mono text-slate-500">ISO 27001 Aligned · UK GDPR</span>
            </div>
          </div>

          {/* Right Column: Approach & Standards */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-medium tracking-wide text-cyan-400">
              About &amp; Approach
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
              UK enterprise standards, radical transparency, and accountable ROI.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
              Traditional consultancies separate strategy from execution, handing complex builds to junior subcontractors. At Datics.co.uk, the principal architects who scope your platform remain hands-on until production handover.
            </p>

            {/* Hairline-Separated Pillars (whitespace + clean dividers, no nested boxes) */}
            <div className="mt-10 divide-y divide-slate-800/90 border-y border-slate-800/90">
              {APPROACH_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="group py-6 transition-colors duration-150 first:pt-6 last:pb-6"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-6">
                    <span className="font-mono text-xs font-medium text-cyan-400 tabular-nums shrink-0">
                      {pillar.number}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight text-white transition-colors duration-150 group-hover:text-cyan-300">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
