import { useEffect, useState } from 'react';
import { useApp } from '../context';
import { t, tr } from '../i18n';
import Logo from './Logo';

export default function Navbar() {
  const { lang, setLang, theme, toggleTheme, navigate, route } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [route]);

  const links: { key: keyof typeof t.nav; href: string }[] = [
    { key: 'home', href: '/' },
    { key: 'services', href: '/services' },
    { key: 'solutions', href: '/solutions' },
    { key: 'projects', href: '/projects' },
    { key: 'pricing', href: '/pricing' },
    { key: 'faq', href: '/faq' },
    { key: 'contact', href: '/contact' },
  ];

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled ? 'wx-glass border-b border-slate-200/60 dark:border-slate-700/40' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <button onClick={() => navigate('/')} className="flex items-center" aria-label="Wevnix home">
          <Logo />
        </button>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map(l => {
            const active = route === l.href || (l.href !== '/' && route.startsWith(l.href));
            return (
              <button
                key={l.href}
                onClick={() => navigate(l.href)}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition ${active ? 'text-indigo-600 dark:text-indigo-300 bg-indigo-50/70 dark:bg-indigo-500/10' : 'text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-300 hover:bg-slate-100/70 dark:hover:bg-slate-800/50'}`}
              >
                {tr(t.nav[l.key], lang)}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center text-xs font-semibold rounded-full border border-slate-200 dark:border-slate-700 overflow-hidden">
            <button onClick={() => setLang('en')} className={`px-2.5 py-1 ${lang === 'en' ? 'wx-grad-bg text-white' : 'text-slate-600 dark:text-slate-300'}`}>EN</button>
            <button onClick={() => setLang('bn')} className={`px-2.5 py-1 ${lang === 'bn' ? 'wx-grad-bg text-white' : 'text-slate-600 dark:text-slate-300'}`}>বাং</button>
          </div>
          <button
            onClick={toggleTheme}
            className="w-9 h-9 grid place-items-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-slate-800/50 transition"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          <button
            onClick={() => navigate('/contact')}
            className="hidden md:inline-flex wx-btn-primary text-sm font-semibold px-4 py-2 rounded-lg"
          >
            {tr(t.nav.getQuote, lang)}
          </button>
          <button
            onClick={() => setOpen(o => !o)}
            className="lg:hidden w-9 h-9 grid place-items-center rounded-lg border border-slate-200 dark:border-slate-700"
            aria-label="Open menu"
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-slate-200/70 dark:border-slate-700/40 wx-glass">
          <div className="px-4 py-3 flex flex-col gap-1 max-w-7xl mx-auto">
            {links.map(l => (
              <button
                key={l.href}
                onClick={() => navigate(l.href)}
                className="text-left px-3 py-2.5 rounded-lg font-medium text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-500/10"
              >
                {tr(t.nav[l.key], lang)}
              </button>
            ))}
            <div className="flex items-center gap-2 pt-2">
              <button onClick={() => setLang('en')} className={`flex-1 px-3 py-2 rounded-lg text-sm font-semibold ${lang === 'en' ? 'wx-grad-bg text-white' : 'border border-slate-200 dark:border-slate-700'}`}>English</button>
              <button onClick={() => setLang('bn')} className={`flex-1 px-3 py-2 rounded-lg text-sm font-semibold ${lang === 'bn' ? 'wx-grad-bg text-white' : 'border border-slate-200 dark:border-slate-700'}`}>বাংলা</button>
            </div>
            <button onClick={() => navigate('/contact')} className="wx-btn-primary mt-2 px-4 py-2.5 rounded-lg font-semibold">
              {tr(t.nav.getQuote, lang)}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
