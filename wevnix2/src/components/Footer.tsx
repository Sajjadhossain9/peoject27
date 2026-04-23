import { useApp } from '../context';
import Logo from './Logo';

export default function Footer() {
  const { navigate, lang } = useApp();
  const isBn = lang === 'bn';

  const cols = [
    {
      title: isBn ? 'কোম্পানি' : 'Company',
      items: [
        { label: isBn ? 'হোম' : 'Home', href: '/' },
        { label: isBn ? 'সার্ভিস' : 'Services', href: '/services' },
        { label: isBn ? 'সলিউশন' : 'Solutions', href: '/solutions' },
        { label: isBn ? 'প্রজেক্ট' : 'Projects', href: '/projects' },
        { label: isBn ? 'প্রাইসিং' : 'Pricing', href: '/pricing' },
      ],
    },
    {
      title: isBn ? 'রিসোর্স' : 'Resources',
      items: [
        { label: 'FAQ', href: '/faq' },
        { label: isBn ? 'যোগাযোগ' : 'Contact', href: '/contact' },
        { label: isBn ? 'ব্লগ' : 'Blog', href: '/' },
        { label: isBn ? 'ক্যারিয়ার' : 'Careers', href: '/' },
      ],
    },
    {
      title: isBn ? 'লিগ্যাল' : 'Legal',
      items: [
        { label: isBn ? 'প্রাইভেসি পলিসি' : 'Privacy Policy', href: '/' },
        { label: isBn ? 'টার্মস অফ সার্ভিস' : 'Terms of Service', href: '/' },
        { label: isBn ? 'রিফান্ড পলিসি' : 'Refund Policy', href: '/' },
      ],
    },
  ];

  return (
    <footer className="relative mt-24 border-t border-slate-200/70 dark:border-slate-800/70 bg-white dark:bg-[#080c18]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400 max-w-sm leading-relaxed">
              {isBn
                ? 'Wevnix বাংলাদেশ-ভিত্তিক একটি সফটওয়্যার সার্ভিস কোম্পানি যা ব্যবসা, প্রতিষ্ঠান এবং স্টার্টআপদের ডিজিটাল সিস্টেম তৈরিতে সহায়তা করে।'
                : 'Wevnix is a Bangladesh-based software services company helping businesses, institutions, and startups build modern digital systems.'}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {['bKash', 'Nagad', 'Rocket', 'Visa', 'MasterCard'].map(p => (
                <span key={p} className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                  {p}
                </span>
              ))}
            </div>
            <div className="mt-5 text-sm text-slate-600 dark:text-slate-400 space-y-1">
              <div>📍 Dhaka, Bangladesh</div>
              <div>📞 <a href="tel:01791453443" className="hover:text-indigo-600">01791453443</a> · <a href="tel:01761007535" className="hover:text-indigo-600">01761007535</a></div>
              <div>💬 WhatsApp: <a href="https://wa.me/8801791453443" target="_blank" rel="noreferrer" className="hover:text-indigo-600">01791453443</a></div>
              <div>✉️ hello@wevnix.com</div>
            </div>
          </div>

          {cols.map(c => (
            <div key={c.title}>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-4">{c.title}</h4>
              <ul className="space-y-2.5 text-sm">
                {c.items.map(it => (
                  <li key={it.label}>
                    <button onClick={() => navigate(it.href)} className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-300 transition">
                      {it.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200/70 dark:border-slate-800/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400">
          <div>© {new Date().getFullYear()} Wevnix. {isBn ? 'সর্বস্বত্ব সংরক্ষিত।' : 'All rights reserved.'}</div>
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/admin')} className="hover:text-indigo-600">Admin</button>
            <span>•</span>
            <span>{isBn ? 'বাংলাদেশে নির্মিত 🇧🇩' : 'Made in Bangladesh 🇧🇩'}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
