import { useApp } from '../context';
import { t, tr } from '../i18n';
import Counter from './Counter';

export default function Hero() {
  const { lang, navigate } = useApp();

  const stats = [
    { v: 8, suffix: '+', label: { en: 'Years experience', bn: 'বছর অভিজ্ঞতা' } },
    { v: 120, suffix: '+', label: { en: 'Projects delivered', bn: 'প্রজেক্ট ডেলিভার' } },
    { v: 45, suffix: '+', label: { en: 'Happy clients', bn: 'সন্তুষ্ট ক্লায়েন্ট' } },
    { v: 99, suffix: '%', label: { en: 'Uptime SLA', bn: 'আপটাইম SLA' } },
  ];

  return (
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden">
      <div className="wx-blob bg-indigo-400 dark:bg-indigo-600 w-[420px] h-[420px] -top-20 -left-20" />
      <div className="wx-blob bg-cyan-400 dark:bg-cyan-600 w-[360px] h-[360px] top-40 -right-16" style={{ animationDelay: '2s' }} />
      <div className="wx-blob bg-fuchsia-400 dark:bg-fuchsia-600 w-[300px] h-[300px] bottom-0 left-1/3" style={{ animationDelay: '4s' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center wx-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-slate-700 backdrop-blur">
            <span className="w-2 h-2 rounded-full bg-emerald-500 wx-pulse-ring" />
            {tr(t.hero.badge, lang)}
          </div>
          <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05]">
            {tr(t.hero.title1, lang)}
            <span className="wx-grad-text">{tr(t.hero.titleHL, lang)}</span>
            {tr(t.hero.title2, lang)}
          </h1>
          <p className="mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {tr(t.hero.sub, lang)}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button onClick={() => navigate('/contact')} className="wx-btn-primary px-6 py-3.5 rounded-xl font-semibold inline-flex items-center gap-2">
              {tr(t.hero.ctaPrimary, lang)} <span>→</span>
            </button>
            <button onClick={() => navigate('/projects')} className="wx-btn-secondary px-6 py-3.5 rounded-xl font-semibold">
              {tr(t.hero.ctaSecondary, lang)}
            </button>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-300">
            {[t.hero.trust.experience, t.hero.trust.support, t.hero.trust.delivery, t.hero.trust.pricing].map((it, i) => (
              <span key={i} className="inline-flex items-center gap-1.5">
                <span className="text-emerald-500">✓</span> {tr(it, lang)}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
          {stats.map((s, i) => (
            <div key={i} className="wx-card rounded-2xl p-5 text-center">
              <div className="text-3xl sm:text-4xl font-extrabold wx-grad-text">
                <Counter to={s.v} suffix={s.suffix} />
              </div>
              <div className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium">{tr(s.label, lang)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
