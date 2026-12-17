import { NAV_LINKS } from '../data/consultancyData';

export function Footer() {
  const handleAnchorClick = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-slate-800/90 bg-[#060D1A] py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 border-b border-slate-800/80 pb-8 md:flex-row md:items-center">
          <div>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-display text-lg font-bold tracking-tight text-white"
            >
              Datics<span className="text-cyan-400">.co.uk</span>
            </a>
            <p className="mt-2 text-xs text-slate-400">
              UK Data Analytics, AI Automation &amp; Cloud Software Consultancy
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-6">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleAnchorClick(item.href);
                }}
                className="text-xs font-medium text-slate-300 transition-colors duration-150 hover:text-cyan-300 whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
            <a
              href="mailto:hello@datics.co.uk"
              className="text-xs font-medium text-cyan-400 transition-colors duration-150 hover:text-cyan-300 whitespace-nowrap"
            >
              hello@datics.co.uk
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 text-xs text-slate-500 lg:flex-row lg:items-center">
          <p>
            © {new Date().getFullYear()} Datics Consulting Ltd. All rights reserved.
          </p>
          <p className="leading-relaxed">
            Registered in England &amp; Wales No. 00000000 · VAT Reg GB 000 0000 00 · Registered Office: 71–75 Shelton Street, Covent Garden, London WC2H 9JQ
          </p>
        </div>
      </div>
    </footer>
  );
}
