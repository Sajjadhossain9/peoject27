import { useApp } from '../context';
import { services } from '../data';
import { tr } from '../i18n';
import { CTASection, SectionHeader, TechStrip } from '../components/Sections';
import Reveal from '../components/Reveal';
import { useState } from 'react';

export default function Services() {
  const { lang } = useApp();
  const cats = ['All', 'Development', 'Design', 'AI & Automation', 'Marketing', 'Data', 'Support'];
  const [cat, setCat] = useState<string>('All');
  const filtered = cat === 'All' ? services : services.filter(s => s.category === cat);

  return (
    <div className="pt-28 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={lang === 'bn' ? 'সার্ভিস' : 'What we do'}
          title={lang === 'bn' ? 'সম্পূর্ণ সফটওয়্যার সার্ভিস' : 'End-to-end software services'}
          sub={lang === 'bn' ? 'ডিজাইন থেকে ডেপ্লয়মেন্ট পর্যন্ত — একটি পার্টনার, সব সার্ভিস।' : 'From design to deployment — one partner, every service you need.'}
        />

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {cats.map(c => (
            <button key={c} onClick={() => setCat(c)} className={`px-4 py-2 rounded-full text-sm font-semibold transition ${cat === c ? 'wx-grad-bg text-white shadow-lg' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-400'}`}>
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((s, i) => (
            <Reveal key={s.id} delay={i * 30}>
              <div className="wx-card rounded-2xl p-6 h-full">
                <div className="flex items-start justify-between">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-500/10 grid place-items-center text-3xl">{s.icon}</div>
                  <span className="text-xs font-semibold px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">{s.category}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold">{tr(s.title, lang)}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{tr(s.desc, lang)}</p>
                <a href="#/contact" className="mt-4 inline-block text-sm font-semibold text-indigo-600 dark:text-indigo-300 hover:underline">
                  {lang === 'bn' ? 'কোটেশন নিন →' : 'Get a quote →'}
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-20"><TechStrip /></div>
      </div>
      <CTASection />
    </div>
  );
}
