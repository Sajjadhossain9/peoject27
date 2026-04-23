import { useApp } from '../context';
import { t, tr } from '../i18n';
import { services, solutions, projects, testimonials, faqs, techs, industries } from '../data';
import Reveal from './Reveal';
import { useState } from 'react';

export function SectionHeader({ eyebrow, title, sub, center = true }: { eyebrow?: string; title: string; sub?: string; center?: boolean }) {
  return (
    <div className={`max-w-3xl ${center ? 'mx-auto text-center' : ''} mb-12`}>
      {eyebrow && <div className="inline-block text-xs font-bold uppercase tracking-wider wx-grad-text mb-3">{eyebrow}</div>}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">{title}</h2>
      {sub && <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">{sub}</p>}
    </div>
  );
}

export function ServicesGrid({ limit }: { limit?: number }) {
  const { lang } = useApp();
  const list = limit ? services.slice(0, limit) : services;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
      {list.map((s, i) => (
        <Reveal key={s.id} delay={i * 40}>
          <div className="wx-card rounded-2xl p-5 h-full">
            <div className="w-12 h-12 rounded-xl wx-grad-bg/10 grid place-items-center text-2xl bg-indigo-50 dark:bg-indigo-500/10">{s.icon}</div>
            <div className="mt-4 text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-300">{s.category}</div>
            <h3 className="mt-1 text-lg font-bold">{tr(s.title, lang)}</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{tr(s.desc, lang)}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function SolutionsGrid({ limit }: { limit?: number }) {
  const { lang, navigate } = useApp();
  const list = limit ? solutions.slice(0, limit) : solutions;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {list.map((s, i) => (
        <Reveal key={s.id} delay={i * 50}>
          <div className="wx-card rounded-2xl p-6 h-full flex flex-col">
            <div className="flex items-start justify-between">
              <div className="text-4xl">{s.icon}</div>
              <span className="text-xs font-semibold px-2 py-1 rounded-md bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300">Ready</span>
            </div>
            <h3 className="mt-4 text-xl font-bold">{tr(s.title, lang)}</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{tr(s.desc, lang)}</p>
            <ul className="mt-4 space-y-1.5 text-sm">
              {(lang === 'en' ? s.features.en : s.features.bn).slice(0, 4).map(f => (
                <li key={f} className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <span className="text-emerald-500">✓</span> {f}
                </li>
              ))}
            </ul>
            <button onClick={() => navigate('/contact')} className="mt-5 wx-btn-secondary py-2 px-4 rounded-lg text-sm font-semibold self-start">
              {lang === 'bn' ? 'বিস্তারিত →' : 'Learn more →'}
            </button>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function WhyChooseUs() {
  const { lang } = useApp();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {t.why.map((w, i) => (
        <Reveal key={i} delay={i * 60}>
          <div className="wx-card rounded-2xl p-6 h-full">
            <div className="text-3xl">{w.icon}</div>
            <h3 className="mt-3 text-lg font-bold">{tr(w.t, lang)}</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{tr(w.d, lang)}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function ProcessSection() {
  const { lang } = useApp();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 relative">
      <div className="hidden lg:block absolute top-8 left-[12%] right-[12%] h-px bg-gradient-to-r from-transparent via-indigo-300 dark:via-indigo-500/50 to-transparent" />
      {t.process.map((p, i) => (
        <Reveal key={i} delay={i * 80}>
          <div className="relative wx-card rounded-2xl p-6 h-full">
            <div className="w-14 h-14 rounded-2xl wx-grad-bg text-white grid place-items-center font-extrabold text-lg shadow-lg">{p.n}</div>
            <h3 className="mt-4 text-lg font-bold">{tr(p.t, lang)}</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{tr(p.d, lang)}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function PortfolioGrid({ limit }: { limit?: number }) {
  const { lang, navigate } = useApp();
  const list = limit ? projects.slice(0, limit) : projects;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {list.map((p, i) => (
        <Reveal key={p.id} delay={i * 60}>
          <div className="wx-card rounded-2xl overflow-hidden group cursor-pointer" onClick={() => navigate('/projects')}>
            <div className={`relative h-48 sm:h-56 bg-gradient-to-br ${p.color} flex items-center justify-center overflow-hidden`}>
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 30% 30%, white 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
              <div className="text-center text-white px-4 relative z-10">
                <div className="text-3xl sm:text-4xl font-black tracking-tight">{p.title}</div>
                <div className="mt-2 text-xs font-mono opacity-90">{p.url}</div>
              </div>
              <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-black/30 backdrop-blur text-white text-xs font-semibold">{p.category}</div>
            </div>
            <div className="p-5">
              <p className="text-sm text-slate-700 dark:text-slate-300">{tr(p.description, lang)}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tags.map(t => (
                  <span key={t} className="text-xs font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function TestimonialsSlider() {
  const { lang } = useApp();
  const [idx, setIdx] = useState(0);
  const visibleCount = 1;
  const total = testimonials.length;
  const prev = () => setIdx(i => (i - 1 + total) % total);
  const next = () => setIdx(i => (i + 1) % total);
  void visibleCount;

  // Show 3 at a time on desktop
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {[0, 1, 2].map(off => {
          const tst = testimonials[(idx + off) % total];
          return (
            <div key={off} className="wx-card rounded-2xl p-6 h-full flex flex-col">
              <div className="text-amber-400 text-lg">{'★'.repeat(tst.rating)}</div>
              <p className="mt-3 text-slate-700 dark:text-slate-200 leading-relaxed flex-1">"{tr(tst.quote, lang)}"</p>
              <div className="mt-5 flex items-center gap-3">
                <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${tst.avatarColor} grid place-items-center text-white font-bold`}>
                  {tst.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                </div>
                <div>
                  <div className="font-bold text-sm">{tst.name}</div>
                  <div className="text-xs text-slate-500">{tst.role} · {tst.company}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-6 flex items-center justify-center gap-3">
        <button onClick={prev} className="w-10 h-10 grid place-items-center rounded-full border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Previous">‹</button>
        <div className="flex gap-1.5">
          {testimonials.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)} className={`h-1.5 rounded-full transition-all ${i === idx ? 'w-8 wx-grad-bg' : 'w-1.5 bg-slate-300 dark:bg-slate-700'}`} aria-label={`Slide ${i + 1}`} />
          ))}
        </div>
        <button onClick={next} className="w-10 h-10 grid place-items-center rounded-full border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Next">›</button>
      </div>
    </div>
  );
}

export function PricingGrid({ preview = false }: { preview?: boolean }) {
  const { lang, navigate, pricing } = useApp();
  return (
    <div>
      <div className="flex items-center justify-center gap-2 mb-8">
        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30">
          ✓ {lang === 'bn' ? 'কোনো লুকানো চার্জ নেই' : 'No hidden charges'}
        </span>
        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30">
          💳 bKash · Nagad · Rocket
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {pricing.map((p, i) => (
          <Reveal key={p.id} delay={i * 80}>
            <div className={`relative wx-card rounded-2xl p-6 h-full flex flex-col ${p.popular ? 'ring-2 ring-indigo-500/60 shadow-2xl' : ''}`}>
              {p.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 wx-grad-bg text-white text-xs font-bold px-3 py-1 rounded-full">
                  {lang === 'bn' ? 'সবচেয়ে জনপ্রিয়' : 'Most Popular'}
                </div>
              )}
              <div className="text-sm font-bold text-indigo-600 dark:text-indigo-300">{tr(p.name, lang)}</div>
              <div className="mt-1 text-sm text-slate-600 dark:text-slate-400">{tr(p.tagline, lang)}</div>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold">৳{p.priceBDT.toLocaleString()}</span>
                <span className="text-sm text-slate-500">{p.monthly ? '/mo' : ''}</span>
              </div>
              <div className="text-xs text-slate-500 mt-1">{lang === 'bn' ? 'এক-সময় চার্জ থেকে শুরু' : 'starting price · one-time'}</div>
              <ul className="mt-5 space-y-2.5 text-sm flex-1">
                {(lang === 'en' ? p.features.en : p.features.bn).map(f => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-0.5">✓</span>
                    <span className="text-slate-700 dark:text-slate-300">{f}</span>
                  </li>
                ))}
              </ul>
              <button onClick={() => navigate('/contact')} className={`mt-6 px-4 py-3 rounded-xl font-semibold ${p.popular ? 'wx-btn-primary' : 'wx-btn-secondary'}`}>
                {tr(p.cta, lang)}
              </button>
            </div>
          </Reveal>
        ))}
      </div>
      {preview && (
        <div className="mt-8 text-center">
          <button onClick={() => navigate('/pricing')} className="wx-btn-secondary px-5 py-2.5 rounded-lg font-semibold">
            {lang === 'bn' ? 'সব প্ল্যান দেখুন →' : 'View full pricing →'}
          </button>
        </div>
      )}
    </div>
  );
}

export function FaqAccordion({ limit }: { limit?: number }) {
  const { lang } = useApp();
  const list = limit ? faqs.slice(0, limit) : faqs;
  const [open, setOpen] = useState<string | null>(list[0]?.id || null);
  return (
    <div className="max-w-3xl mx-auto space-y-3">
      {list.map(f => {
        const isOpen = open === f.id;
        return (
          <div key={f.id} className="wx-card rounded-xl overflow-hidden">
            <button onClick={() => setOpen(isOpen ? null : f.id)} className="w-full text-left p-5 flex items-center justify-between gap-4">
              <span className="font-semibold text-slate-900 dark:text-white">{tr(f.q, lang)}</span>
              <span className={`shrink-0 w-7 h-7 rounded-full grid place-items-center transition-transform ${isOpen ? 'rotate-45 wx-grad-bg text-white' : 'bg-slate-100 dark:bg-slate-800'}`}>+</span>
            </button>
            <div className={`grid transition-all ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
              <div className="overflow-hidden">
                <div className="px-5 pb-5 text-slate-600 dark:text-slate-300 leading-relaxed">{tr(f.a, lang)}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function CTASection() {
  const { lang, navigate } = useApp();
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative wx-grad-bg rounded-3xl p-8 sm:p-14 text-center overflow-hidden">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, white 1px, transparent 1px), radial-gradient(circle at 80% 70%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">{tr(t.sections.ctaTitle, lang)}</h2>
            <p className="mt-4 text-white/90 max-w-2xl mx-auto text-base sm:text-lg">{tr(t.sections.ctaSub, lang)}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button onClick={() => navigate('/contact')} className="bg-white text-indigo-700 hover:bg-indigo-50 px-6 py-3.5 rounded-xl font-bold transition">
                {lang === 'bn' ? 'ফ্রি কনসাল্টেশন →' : 'Get free consultation →'}
              </button>
              <a href="https://wa.me/8801791453443" target="_blank" rel="noreferrer" className="bg-white/10 hover:bg-white/20 backdrop-blur border border-white/30 text-white px-6 py-3.5 rounded-xl font-bold">
                💬 WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TechStrip() {
  const { lang } = useApp();
  return (
    <div>
      <div className="text-center text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-6">{tr(t.techs, lang)}</div>
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
        {techs.map(tech => (
          <div key={tech.name} className="px-4 py-2 rounded-xl wx-card text-sm font-semibold flex items-center gap-2">
            <span className="text-base">{tech.icon}</span> {tech.name}
          </div>
        ))}
      </div>
    </div>
  );
}

export function IndustriesGrid() {
  const { lang } = useApp();
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
      {industries.map(ind => (
        <div key={ind.name.en} className="wx-card rounded-xl p-4 text-center">
          <div className="text-3xl">{ind.icon}</div>
          <div className="mt-2 text-sm font-semibold">{tr(ind.name, lang)}</div>
        </div>
      ))}
    </div>
  );
}

export function NewsletterSection() {
  const { lang } = useApp();
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  return (
    <section className="py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="wx-card rounded-3xl p-8 sm:p-10 text-center">
          <div className="text-3xl">📬</div>
          <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold">{lang === 'bn' ? 'আমাদের নিউজলেটার সাবস্ক্রাইব করুন' : 'Get insights, tips & offers'}</h3>
          <p className="mt-2 text-slate-600 dark:text-slate-400">{lang === 'bn' ? 'মাসে ১-২ টি ইমেইল। স্প্যাম নয়।' : '1–2 emails per month. No spam, ever.'}</p>
          {done ? (
            <div className="mt-5 inline-flex items-center gap-2 text-emerald-600 font-semibold">✓ {lang === 'bn' ? 'ধন্যবাদ! সাবস্ক্রাইব করা হয়েছে।' : "Thanks! You're subscribed."}</div>
          ) : (
            <form onSubmit={e => { e.preventDefault(); if (email.includes('@')) setDone(true); }} className="mt-5 flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
              <input value={email} onChange={e => setEmail(e.target.value)} type="email" required placeholder="you@company.com" className="wx-input flex-1" />
              <button type="submit" className="wx-btn-primary px-5 py-3 rounded-xl font-semibold">{lang === 'bn' ? 'সাবস্ক্রাইব' : 'Subscribe'}</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
