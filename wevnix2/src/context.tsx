import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Lang, Theme, PricingPlan } from './types';
import { initialPricing } from './data';

interface AppContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  theme: Theme;
  toggleTheme: () => void;
  route: string;
  navigate: (r: string) => void;
  pricing: PricingPlan[];
  setPricing: (p: PricingPlan[]) => void;
  isAdmin: boolean;
  setIsAdmin: (b: boolean) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => (localStorage.getItem('wx-lang') as Lang) || 'en');
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('wx-theme') as Theme) || 'light');
  const [route, setRoute] = useState<string>(() => window.location.hash.replace('#', '') || '/');
  const [pricing, setPricingState] = useState<PricingPlan[]>(() => {
    try {
      const stored = localStorage.getItem('wx-pricing');
      return stored ? JSON.parse(stored) : initialPricing;
    } catch { return initialPricing; }
  });
  const [isAdmin, setIsAdminState] = useState<boolean>(() => sessionStorage.getItem('wx-admin') === '1');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('wx-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('wx-lang', lang);
    document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';
  }, [lang]);

  useEffect(() => {
    const onHash = () => {
      setRoute(window.location.hash.replace('#', '') || '/');
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const setLang = (l: Lang) => setLangState(l);
  const toggleTheme = () => setTheme(t => (t === 'light' ? 'dark' : 'light'));
  const navigate = (r: string) => {
    window.location.hash = r;
  };
  const setPricing = (p: PricingPlan[]) => {
    setPricingState(p);
    localStorage.setItem('wx-pricing', JSON.stringify(p));
  };
  const setIsAdmin = (b: boolean) => {
    setIsAdminState(b);
    sessionStorage.setItem('wx-admin', b ? '1' : '0');
  };

  return (
    <AppContext.Provider value={{ lang, setLang, theme, toggleTheme, route, navigate, pricing, setPricing, isAdmin, setIsAdmin }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
