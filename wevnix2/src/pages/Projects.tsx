import { useApp } from '../context';
import { projects } from '../data';
import { tr } from '../i18n';
import { CTASection, SectionHeader } from '../components/Sections';
import Reveal from '../components/Reveal';

export default function Projects() {
  const { lang } = useApp();
  return (
    <div className="pt-28 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={lang === 'bn' ? 'কাজ' : 'Case studies'}
          title={lang === 'bn' ? 'আমাদের সাম্প্রতিক প্রজেক্ট' : 'Real projects, real results'}
          sub={lang === 'bn' ? 'চ্যালেঞ্জ → সলিউশন → ফলাফল।' : 'Each project tells a story of challenge, solution, and measurable result.'}
        />

        <div className="space-y-12">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 60}>
              <div className="wx-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-5">
                <div className={`lg:col-span-2 bg-gradient-to-br ${p.color} p-10 text-white relative overflow-hidden min-h-[260px] flex flex-col justify-between`}>
                  <div className="absolute inset-0 opacity-15" style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, white 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }} />
                  <div className="relative">
                    <div className="text-xs font-bold tracking-widest uppercase opacity-90">{p.category}</div>
                    <h3 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">{p.title}</h3>
                  </div>
                  <a href={`https://${p.url}`} target="_blank" rel="noreferrer" className="relative mt-6 inline-flex items-center gap-2 text-sm font-semibold bg-white/20 backdrop-blur border border-white/40 px-3 py-1.5 rounded-lg w-fit hover:bg-white/30">
                    🌐 {p.url}
                  </a>
                </div>
                <div className="lg:col-span-3 p-8">
                  <p className="text-slate-700 dark:text-slate-300">{tr(p.description, lang)}</p>
                  <div className="mt-6 grid sm:grid-cols-3 gap-4">
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wide text-rose-500">{lang === 'bn' ? 'চ্যালেঞ্জ' : 'Challenge'}</div>
                      <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{tr(p.challenge, lang)}</p>
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wide text-indigo-500">{lang === 'bn' ? 'সলিউশন' : 'Solution'}</div>
                      <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{tr(p.solution, lang)}</p>
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wide text-emerald-500">{lang === 'bn' ? 'ফলাফল' : 'Result'}</div>
                      <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{tr(p.result, lang)}</p>
                    </div>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {p.tags.map(tag => (
                      <span key={tag} className="text-xs font-semibold px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <CTASection />
    </div>
  );
}
