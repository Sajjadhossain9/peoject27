import { trustedLogos } from '../data';
import { useApp } from '../context';
import { t, tr } from '../i18n';

export default function TrustedStrip() {
  const { lang } = useApp();
  const items = [...trustedLogos, ...trustedLogos];
  return (
    <section className="py-12 border-y border-slate-200/70 dark:border-slate-800/70 bg-white/40 dark:bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {tr(t.trusted, lang)}
        </p>
        <div className="mt-6 overflow-hidden relative" style={{ maskImage: 'linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)' }}>
          <div className="flex gap-10 wx-marquee whitespace-nowrap">
            {items.map((l, i) => (
              <div key={i} className="text-lg sm:text-xl font-bold text-slate-400 dark:text-slate-500 hover:text-indigo-500 dark:hover:text-indigo-300 transition tracking-tight">
                {l}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
