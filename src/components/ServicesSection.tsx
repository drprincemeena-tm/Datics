import { ArrowUpRight, CloudCog, Cpu, Database } from 'lucide-react';
import { CORE_SERVICES, ProjectScopeOption, ServiceItem } from '../data/consultancyData';

interface ServicesSectionProps {
  onSelectService: (scope: ProjectScopeOption) => void;
}

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const iconClass = 'h-5 w-5 text-cyan-400';
  switch (name) {
    case 'database':
      return <Database className={iconClass} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={iconClass} aria-hidden="true" />;
    case 'cloud':
      return <CloudCog className={iconClass} aria-hidden="true" />;
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="border-b border-slate-800/80 bg-[#060D1A] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-cyan-400">
              Core Services
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
              Three engineering disciplines built for measurable commercial impact.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-300">
            We design, build, and integrate production infrastructure rather than slide decks—combining data engineering, applied AI, and bespoke cloud development under one senior team.
          </p>
        </div>

        {/* 3-Column Services Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CORE_SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between rounded-xl border border-slate-800/90 bg-navy-900 p-7 transition-[transform,border-color,background-color] duration-200 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-navy-850"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-blue-700 bg-slate-blue-800/60 transition-colors duration-200 group-hover:border-cyan-400/40 group-hover:bg-cyan-400/10">
                    <ServiceIcon name={service.iconName} />
                  </div>
                  <span className="font-mono text-xs font-medium text-slate-400 tabular-nums">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-semibold tracking-tight text-white">
                  {service.number}. {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {service.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-slate-800/90 pt-5">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1 w-3 shrink-0 rounded-full bg-cyan-400/80"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex items-center justify-between gap-4 border-t border-slate-800/90 pt-5">
                <span className="text-xs font-medium text-slate-400">
                  {service.outcomeMetric}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold text-cyan-400 transition-colors duration-150 hover:bg-cyan-400/10 hover:text-cyan-300 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  Scope project
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
