import { useState } from 'react';
import { useApp } from '../context';

const TLDS = ['.com', '.com.bd', '.net.bd', '.org.bd', '.edu.bd', '.bd'];

// Simulated availability check. Structured so it can be swapped to a real WHOIS/registrar API.
// API placeholder: GET /api/domain/check?name=mybrand&tld=.com → { available: boolean, premium?: boolean, priceBDT?: number }
function simulateCheck(name: string, tld: string): { available: boolean; priceBDT: number } {
  const taken = ['google', 'facebook', 'amazon', 'microsoft', 'wevnix', 'daraz', 'pathao', 'bkash', 'nagad'];
  const lower = name.toLowerCase().trim();
  const isTaken = taken.includes(lower) || (lower.length <= 3);
  // Hash-based deterministic faux check
  const h = [...lower].reduce((a, c) => a + c.charCodeAt(0), 0);
  const seedTaken = isTaken || (h % 4 === 0);
  const prices: Record<string, number> = { '.com': 1200, '.com.bd': 2500, '.net.bd': 2500, '.org.bd': 2500, '.edu.bd': 2500, '.bd': 6000 };
  return { available: !seedTaken, priceBDT: prices[tld] || 1500 };
}

export default function DomainSearch() {
  const { lang } = useApp();
  const isBn = lang === 'bn';
  const [name, setName] = useState('');
  const [results, setResults] = useState<{ tld: string; available: boolean; priceBDT: number }[]>([]);
  const [loading, setLoading] = useState(false);

  const search = () => {
    const clean = name.trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
    if (!clean) return;
    setLoading(true);
    setResults([]);
    setTimeout(() => {
      setResults(TLDS.map(tld => ({ tld, ...simulateCheck(clean, tld) })));
      setLoading(false);
    }, 700);
  };

  const cleanName = name.trim().toLowerCase().replace(/[^a-z0-9-]/g, '') || 'yourbrand';

  return (
    <div className="wx-card rounded-2xl p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="flex-1 flex items-center wx-input !p-0 overflow-hidden">
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && search()}
            placeholder={isBn ? 'যেমন: yourbrand' : 'e.g. yourbrand'}
            className="flex-1 bg-transparent px-4 py-3 focus:outline-none"
          />
          <span className="px-3 text-slate-500 text-sm border-l border-slate-200 dark:border-slate-700">.com / .bd</span>
        </div>
        <button onClick={search} disabled={loading} className="wx-btn-primary px-6 py-3 rounded-xl font-semibold disabled:opacity-60">
          {loading ? (isBn ? 'খোঁজা হচ্ছে…' : 'Searching…') : (isBn ? 'খুঁজুন' : 'Search')}
        </button>
      </div>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {(results.length ? results : TLDS.map(tld => ({ tld, available: null as null | boolean, priceBDT: 0 }))).map(r => (
          <div key={r.tld} className={`flex items-center justify-between p-3 rounded-xl border ${r.available === true ? 'border-emerald-300 bg-emerald-50/50 dark:bg-emerald-500/10 dark:border-emerald-500/30' : r.available === false ? 'border-rose-300 bg-rose-50/50 dark:bg-rose-500/10 dark:border-rose-500/30' : 'border-slate-200 dark:border-slate-700'}`}>
            <div className="min-w-0">
              <div className="text-sm font-semibold truncate">{cleanName}<span className="text-indigo-600 dark:text-indigo-300">{r.tld}</span></div>
              <div className="text-xs text-slate-500">
                {r.available === true && (isBn ? `উপলব্ধ · ৳${r.priceBDT.toLocaleString()}/বছর` : `Available · ৳${r.priceBDT.toLocaleString()}/yr`)}
                {r.available === false && (isBn ? 'নেওয়া হয়েছে' : 'Not available')}
                {r.available === null && (isBn ? 'চেক করতে সার্চ করুন' : 'Search to check availability')}
              </div>
            </div>
            {r.available === true && (
              <a href="#/contact" className="text-xs font-semibold wx-btn-primary px-3 py-1.5 rounded-lg whitespace-nowrap">
                {isBn ? 'নিন' : 'Buy'}
              </a>
            )}
            {r.available === false && (
              <span className="text-xs font-semibold text-rose-600">✕</span>
            )}
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-500 mt-4">
        {isBn ? 'রিয়েল-টাইম WHOIS API ইন্টিগ্রেশনের জন্য প্রস্তুত আর্কিটেকচার।' : 'Architecture ready for real-time WHOIS / registrar API integration.'}
      </p>
    </div>
  );
}
