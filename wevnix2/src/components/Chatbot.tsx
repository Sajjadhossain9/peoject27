import { useEffect, useRef, useState } from 'react';
import { useApp } from '../context';

interface Msg { from: 'bot' | 'user'; text: string }

const replies: { keys: string[]; en: string; bn: string }[] = [
  { keys: ['price', 'pricing', 'cost', 'taka', 'দাম', 'মূল্য', 'প্রাইস'],
    en: 'Our packages start at ৳25,000 (Starter), ৳75,000 (Business), ৳200,000 (Enterprise). See full details on the Pricing page!',
    bn: 'আমাদের প্যাকেজ ২৫,০০০৳ (স্টার্টার), ৭৫,০০০৳ (বিজনেস), ২,০০,০০০৳ (এন্টারপ্রাইজ) থেকে শুরু। প্রাইসিং পেজে সম্পূর্ণ বিবরণ দেখুন।' },
  { keys: ['domain', 'hosting', 'ডোমেইন', 'হোস্টিং'],
    en: 'We register .com, .com.bd, .org.bd, .net.bd, .edu.bd and .bd domains. Try the domain search on our homepage!',
    bn: 'আমরা .com, .com.bd, .org.bd, .net.bd, .edu.bd এবং .bd ডোমেইন রেজিস্টার করি। হোমপেজে ডোমেইন সার্চ করুন!' },
  { keys: ['school', 'madrasa', 'college', 'স্কুল', 'মাদ্রাসা', 'কলেজ'],
    en: 'Yes! We build School, College, and Madrasa Management Systems used by institutions across Bangladesh. Visit our Solutions page.',
    bn: 'হ্যাঁ! আমরা স্কুল, কলেজ ও মাদ্রাসা ম্যানেজমেন্ট সিস্টেম তৈরি করি। সলিউশন পেজে যান।' },
  { keys: ['contact', 'phone', 'call', 'whatsapp', 'যোগাযোগ', 'ফোন'],
    en: 'Reach us 24/7: 📞 01791453443 / 01761007535 · WhatsApp: 01791453443 · Email: hello@wevnix.com',
    bn: '২৪/৭ যোগাযোগ: 📞 ০১৭৯১৪৫৩৪৪৩ / ০১৭৬১০০৭৫৩৫ · WhatsApp: ০১৭৯১৪৫৩৪৪৩' },
  { keys: ['time', 'how long', 'duration', 'সময়', 'কতদিন'],
    en: 'Standard websites: 2–4 weeks. Custom software: 6–12 weeks. We share weekly demos throughout.',
    bn: 'স্ট্যান্ডার্ড ওয়েবসাইট: ২-৪ সপ্তাহ। কাস্টম সফটওয়্যার: ৬-১২ সপ্তাহ। সাপ্তাহিক ডেমো শেয়ার করি।' },
  { keys: ['payment', 'bkash', 'nagad', 'rocket', 'পেমেন্ট'],
    en: 'We accept bKash, Nagad, Rocket, bank transfer, and international wire. Flexible milestone-based payments.',
    bn: 'bKash, Nagad, Rocket, ব্যাংক ট্রান্সফার ও আন্তর্জাতিক wire গ্রহণ করি।' },
  { keys: ['ai', 'chatbot', 'automation', 'এআই'],
    en: 'We integrate OpenAI, Claude, and custom LLMs into chatbots, internal tools, and workflows. Big efficiency gains!',
    bn: 'আমরা OpenAI, Claude এবং কাস্টম LLM ইন্টিগ্রেট করি।' },
];

function findReply(text: string, lang: 'en' | 'bn'): string {
  const lower = text.toLowerCase();
  for (const r of replies) {
    if (r.keys.some(k => lower.includes(k))) return lang === 'bn' ? r.bn : r.en;
  }
  return lang === 'bn'
    ? 'সাহায্য করতে চাই! আপনি প্রাইসিং, সার্ভিস, ডোমেইন বা সময়সীমা সম্পর্কে জিজ্ঞাসা করতে পারেন। অথবা সরাসরি কল: ০১৭৯১৪৫৩৪৪৩'
    : 'Happy to help! Ask me about pricing, services, domains, timelines, or payments. Or call us directly: 01791453443';
}

export default function Chatbot({ onClose }: { onClose: () => void }) {
  const { lang } = useApp();
  const isBn = lang === 'bn';
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: 'bot', text: isBn ? 'হ্যালো! 👋 আমি Wevnix এর AI সহকারী। কীভাবে সাহায্য করতে পারি?' : "Hi there! 👋 I'm Wevnix's AI assistant. How can I help today?" },
  ]);
  const [input, setInput] = useState('');
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => { scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: 'smooth' }); }, [msgs]);

  const send = () => {
    const text = input.trim();
    if (!text) return;
    setMsgs(m => [...m, { from: 'user', text }]);
    setInput('');
    setTimeout(() => {
      setMsgs(m => [...m, { from: 'bot', text: findReply(text, lang) }]);
    }, 600);
  };

  const quick = isBn
    ? ['প্রাইসিং কেমন?', 'মাদ্রাসা সিস্টেম আছে?', 'কতদিন সময় লাগবে?']
    : ['What does it cost?', 'Do you build school systems?', 'How long does it take?'];

  return (
    <div className="fixed bottom-24 right-4 z-50 w-[92vw] max-w-sm wx-card rounded-2xl overflow-hidden flex flex-col" style={{ height: '60vh', maxHeight: 520 }}>
      <div className="wx-grad-bg p-4 text-white flex items-center justify-between">
        <div>
          <div className="font-bold">Wevnix Assistant</div>
          <div className="text-xs opacity-90 flex items-center gap-1.5">
            <span className="w-2 h-2 bg-emerald-300 rounded-full"></span>
            {isBn ? 'অনলাইন · সাধারণত তাৎক্ষণিক উত্তর' : 'Online · usually replies instantly'}
          </div>
        </div>
        <button onClick={onClose} className="text-white/80 hover:text-white text-lg">✕</button>
      </div>

      <div ref={scroller} className="flex-1 overflow-y-auto p-3 space-y-2 bg-slate-50 dark:bg-[#0a1020]">
        {msgs.map((m, i) => (
          <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm leading-relaxed ${m.from === 'user' ? 'wx-grad-bg text-white rounded-br-sm' : 'bg-white dark:bg-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-bl-sm'}`}>
              {m.text}
            </div>
          </div>
        ))}
        {msgs.length <= 1 && (
          <div className="flex flex-wrap gap-1.5 pt-2">
            {quick.map(q => (
              <button key={q} onClick={() => { setInput(q); setTimeout(() => { setMsgs(m => [...m, { from: 'user', text: q }]); setInput(''); setTimeout(() => setMsgs(m => [...m, { from: 'bot', text: findReply(q, lang) }]), 500); }, 0); }} className="text-xs px-2.5 py-1.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-400">
                {q}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-slate-200 dark:border-slate-700 p-2 flex gap-2 bg-white dark:bg-slate-900">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send()}
          placeholder={isBn ? 'মেসেজ লিখুন…' : 'Type a message…'}
          className="flex-1 bg-transparent px-3 py-2 text-sm focus:outline-none"
        />
        <button onClick={send} className="wx-grad-bg text-white px-3 py-2 rounded-lg text-sm font-semibold">
          {isBn ? 'পাঠান' : 'Send'}
        </button>
      </div>
    </div>
  );
}
