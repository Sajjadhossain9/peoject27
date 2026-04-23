import { useState } from 'react';
import { useApp } from '../context';
import { faqs, projects, services, solutions, testimonials } from '../data';
import { tr } from '../i18n';

const ADMIN_USER = 'admin';
const ADMIN_PASS = 'wevnix2026';

type Tab = 'overview' | 'pricing' | 'services' | 'solutions' | 'projects' | 'testimonials' | 'faqs' | 'leads' | 'chatbot' | 'settings';

export default function Admin() {
  const { isAdmin, setIsAdmin, pricing, setPricing, lang } = useApp();
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [err, setErr] = useState('');
  const [tab, setTab] = useState<Tab>('overview');

  if (!isAdmin) {
    return (
      <div className="pt-28 pb-12 min-h-[70vh] grid place-items-center">
        <div className="w-full max-w-md wx-card rounded-2xl p-8 mx-4">
          <div className="text-center mb-6">
            <div className="w-14 h-14 mx-auto wx-grad-bg rounded-2xl grid place-items-center text-2xl text-white">🔐</div>
            <h1 className="mt-4 text-2xl font-extrabold">Admin Login</h1>
            <p className="text-sm text-slate-500 mt-1">Wevnix administration panel</p>
          </div>
          <form onSubmit={e => { e.preventDefault(); if (user === ADMIN_USER && pass === ADMIN_PASS) { setIsAdmin(true); setErr(''); } else { setErr('Invalid credentials. Try admin / wevnix2026'); } }} className="space-y-3">
            <input className="wx-input" placeholder="Username" value={user} onChange={e => setUser(e.target.value)} />
            <input type="password" className="wx-input" placeholder="Password" value={pass} onChange={e => setPass(e.target.value)} />
            {err && <div className="text-sm text-rose-500">{err}</div>}
            <button className="wx-btn-primary w-full py-3 rounded-xl font-semibold">Sign in</button>
          </form>
          <p className="text-xs text-slate-500 mt-4 text-center">Demo: <code>admin</code> / <code>wevnix2026</code></p>
        </div>
      </div>
    );
  }

  const tabs: { k: Tab; label: string; icon: string }[] = [
    { k: 'overview', label: 'Overview', icon: '📊' },
    { k: 'pricing', label: 'Pricing', icon: '💰' },
    { k: 'services', label: 'Services', icon: '🛠️' },
    { k: 'solutions', label: 'Solutions', icon: '🧩' },
    { k: 'projects', label: 'Projects', icon: '🎨' },
    { k: 'testimonials', label: 'Testimonials', icon: '⭐' },
    { k: 'faqs', label: 'FAQs', icon: '❓' },
    { k: 'leads', label: 'Leads', icon: '📬' },
    { k: 'chatbot', label: 'Chatbot', icon: '🤖' },
    { k: 'settings', label: 'Settings', icon: '⚙️' },
  ];

  return (
    <div className="pt-20 pb-10 min-h-screen bg-slate-50/60 dark:bg-[#080c18]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6">
        <aside className="wx-card rounded-2xl p-3 h-fit lg:sticky lg:top-20">
          <div className="px-3 py-2 mb-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Admin Panel</div>
          </div>
          <nav className="space-y-0.5">
            {tabs.map(tt => (
              <button key={tt.k} onClick={() => setTab(tt.k)} className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 ${tab === tt.k ? 'wx-grad-bg text-white' : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
                <span>{tt.icon}</span> {tt.label}
              </button>
            ))}
          </nav>
          <button onClick={() => setIsAdmin(false)} className="mt-3 w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10">
            ⏻ Sign out
          </button>
        </aside>

        <main className="space-y-6">
          {tab === 'overview' && (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                  { l: 'Services', v: services.length, c: 'from-indigo-500 to-purple-500' },
                  { l: 'Solutions', v: solutions.length, c: 'from-cyan-500 to-blue-500' },
                  { l: 'Projects', v: projects.length, c: 'from-emerald-500 to-teal-500' },
                  { l: 'Leads', v: 28, c: 'from-rose-500 to-pink-500' },
                ].map(s => (
                  <div key={s.l} className="wx-card rounded-2xl p-4">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.c} mb-3`} />
                    <div className="text-2xl font-extrabold">{s.v}</div>
                    <div className="text-xs text-slate-500">{s.l}</div>
                  </div>
                ))}
              </div>
              <div className="wx-card rounded-2xl p-6">
                <h3 className="font-bold mb-4">Recent activity</h3>
                <ul className="space-y-3 text-sm">
                  {['New lead from contact form — Sadia Rahman', 'Pricing updated — Business plan', 'New chatbot conversation — 12:42', 'Project added — Madrasah Darul Huda', 'Testimonial published — Tanvir Ahmed'].map((a, i) => (
                    <li key={i} className="flex items-center gap-3 pb-3 border-b last:border-0 border-slate-100 dark:border-slate-800">
                      <div className="w-2 h-2 rounded-full wx-grad-bg" /> {a}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {tab === 'pricing' && (
            <div className="wx-card rounded-2xl p-6">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-lg">Manage Pricing Plans</h3>
                <span className="text-xs text-emerald-600 font-semibold">● Live on website</span>
              </div>
              <div className="space-y-4">
                {pricing.map((p, idx) => (
                  <div key={p.id} className="border border-slate-200 dark:border-slate-700 rounded-xl p-4">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <input className="wx-input flex-1 min-w-[160px]" value={p.name.en} onChange={e => { const n = [...pricing]; n[idx] = { ...n[idx], name: { ...n[idx].name, en: e.target.value } }; setPricing(n); }} />
                      <input className="wx-input w-40" type="number" value={p.priceBDT} onChange={e => { const n = [...pricing]; n[idx] = { ...n[idx], priceBDT: Number(e.target.value) }; setPricing(n); }} />
                      <label className="text-sm font-semibold flex items-center gap-2">
                        <input type="checkbox" checked={!!p.popular} onChange={e => { const n = pricing.map(pp => ({ ...pp, popular: false })); n[idx] = { ...n[idx], popular: e.target.checked }; setPricing(n); }} />
                        Popular
                      </label>
                    </div>
                    <textarea className="wx-input resize-none text-sm" rows={4} value={p.features.en.join('\n')} onChange={e => { const n = [...pricing]; n[idx] = { ...n[idx], features: { ...n[idx].features, en: e.target.value.split('\n') } }; setPricing(n); }} />
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-500 mt-4">✓ Changes saved instantly to local store. In production, this calls <code>PATCH /api/pricing/:id</code>.</p>
            </div>
          )}

          {tab === 'services' && (
            <div className="wx-card rounded-2xl p-6">
              <h3 className="font-bold text-lg mb-4">Services ({services.length})</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {services.map(s => (
                  <div key={s.id} className="flex items-center gap-3 p-3 border border-slate-200 dark:border-slate-700 rounded-lg">
                    <div className="text-2xl">{s.icon}</div>
                    <div className="flex-1">
                      <div className="font-semibold text-sm">{tr(s.title, lang)}</div>
                      <div className="text-xs text-slate-500">{s.category}</div>
                    </div>
                    <button className="text-xs font-semibold text-indigo-600">Edit</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'solutions' && (
            <div className="wx-card rounded-2xl p-6">
              <h3 className="font-bold text-lg mb-4">Solutions ({solutions.length})</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {solutions.map(s => (
                  <div key={s.id} className="flex items-center gap-3 p-3 border border-slate-200 dark:border-slate-700 rounded-lg">
                    <div className="text-2xl">{s.icon}</div>
                    <div className="flex-1 font-semibold text-sm">{tr(s.title, lang)}</div>
                    <button className="text-xs font-semibold text-indigo-600">Edit</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'projects' && (
            <div className="wx-card rounded-2xl p-6">
              <h3 className="font-bold text-lg mb-4">Projects ({projects.length})</h3>
              <table className="w-full text-sm">
                <thead><tr className="text-left text-xs uppercase text-slate-500"><th className="py-2">Title</th><th>URL</th><th>Category</th><th></th></tr></thead>
                <tbody>
                  {projects.map(p => (
                    <tr key={p.id} className="border-t border-slate-200 dark:border-slate-800">
                      <td className="py-3 font-semibold">{p.title}</td>
                      <td className="text-slate-500">{p.url}</td>
                      <td><span className="text-xs px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800">{p.category}</span></td>
                      <td className="text-right"><button className="text-xs font-semibold text-indigo-600">Edit</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'testimonials' && (
            <div className="wx-card rounded-2xl p-6">
              <h3 className="font-bold text-lg mb-4">Testimonials ({testimonials.length})</h3>
              <div className="space-y-2">
                {testimonials.map(t => (
                  <div key={t.id} className="p-3 border border-slate-200 dark:border-slate-700 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="font-semibold text-sm">{t.name} <span className="text-slate-500 font-normal">— {t.company}</span></div>
                      <div className="text-amber-400 text-sm">{'★'.repeat(t.rating)}</div>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-1">{tr(t.quote, lang)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'faqs' && (
            <div className="wx-card rounded-2xl p-6">
              <h3 className="font-bold text-lg mb-4">FAQs ({faqs.length})</h3>
              <div className="space-y-2">
                {faqs.map(f => (
                  <details key={f.id} className="p-3 border border-slate-200 dark:border-slate-700 rounded-lg">
                    <summary className="font-semibold text-sm cursor-pointer">{tr(f.q, lang)}</summary>
                    <p className="mt-2 text-sm text-slate-500">{tr(f.a, lang)}</p>
                  </details>
                ))}
              </div>
            </div>
          )}

          {tab === 'leads' && (
            <div className="wx-card rounded-2xl p-6">
              <h3 className="font-bold text-lg mb-4">Recent leads</h3>
              <div className="space-y-2">
                {[
                  { n: 'Sadia Rahman', e: 'sadia@glow.bd', s: 'E-commerce', t: '2h ago' },
                  { n: 'Tanvir Ahmed', e: 'tanvir@eduspark.io', s: 'Custom Software', t: '5h ago' },
                  { n: 'Mufti Mamun', e: 'principal@dh.edu.bd', s: 'Madrasa System', t: '1d ago' },
                  { n: 'Imran Khan', e: 'imran@aaubdrone.com', s: 'Web App', t: '2d ago' },
                ].map((l, i) => (
                  <div key={i} className="flex items-center justify-between p-3 border border-slate-200 dark:border-slate-700 rounded-lg">
                    <div>
                      <div className="font-semibold text-sm">{l.n}</div>
                      <div className="text-xs text-slate-500">{l.e} · {l.s}</div>
                    </div>
                    <div className="text-xs text-slate-500">{l.t}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'chatbot' && (
            <div className="wx-card rounded-2xl p-6 space-y-4">
              <h3 className="font-bold text-lg">Chatbot Settings</h3>
              <label className="block">
                <div className="text-sm font-semibold mb-1.5">Welcome message</div>
                <input className="wx-input" defaultValue="Hi there! 👋 How can I help today?" />
              </label>
              <label className="block">
                <div className="text-sm font-semibold mb-1.5">Auto-reply delay (ms)</div>
                <input type="number" className="wx-input" defaultValue={600} />
              </label>
              <label className="block">
                <div className="text-sm font-semibold mb-1.5">OpenAI API Key</div>
                <input type="password" className="wx-input" placeholder="sk-..." />
              </label>
              <button className="wx-btn-primary px-5 py-2.5 rounded-lg font-semibold">Save settings</button>
            </div>
          )}

          {tab === 'settings' && (
            <div className="wx-card rounded-2xl p-6 space-y-4">
              <h3 className="font-bold text-lg">Site Settings</h3>
              <label className="block"><div className="text-sm font-semibold mb-1.5">Brand name</div><input className="wx-input" defaultValue="Wevnix" /></label>
              <label className="block"><div className="text-sm font-semibold mb-1.5">Contact email</div><input className="wx-input" defaultValue="hello@wevnix.com" /></label>
              <label className="block"><div className="text-sm font-semibold mb-1.5">WhatsApp number</div><input className="wx-input" defaultValue="01791453443" /></label>
              <button className="wx-btn-primary px-5 py-2.5 rounded-lg font-semibold">Save</button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
