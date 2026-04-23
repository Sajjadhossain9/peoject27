import { useApp } from '../context';
import { CTASection, FaqAccordion, PricingGrid, SectionHeader } from '../components/Sections';
import DomainSearch from '../components/DomainSearch';

export default function Pricing() {
  const { lang } = useApp();
  return (
    <div className="pt-28 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Pricing"
          title={lang === 'bn' ? 'সহজ, স্বচ্ছ মূল্য' : 'Simple, transparent pricing'}
          sub={lang === 'bn' ? 'সব মূল্য বাংলাদেশী টাকায়। কোনো লুকানো চার্জ নেই।' : 'All prices in BDT. No hidden charges. Pay via bKash, Nagad, Rocket or bank.'}
        />
        <PricingGrid />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: '💳', t: lang === 'bn' ? 'মোবাইল পেমেন্ট' : 'Mobile Payment', d: 'bKash · Nagad · Rocket' },
            { icon: '🏦', t: lang === 'bn' ? 'ব্যাংক ট্রান্সফার' : 'Bank Transfer', d: lang === 'bn' ? 'বাংলাদেশের সব ব্যাংক' : 'All Bangladeshi banks' },
            { icon: '🌍', t: lang === 'bn' ? 'আন্তর্জাতিক' : 'International', d: 'Wise · PayPal · Wire' },
          ].map(p => (
            <div key={p.t} className="wx-card rounded-2xl p-5 flex items-center gap-4">
              <div className="text-3xl">{p.icon}</div>
              <div>
                <div className="font-bold">{p.t}</div>
                <div className="text-sm text-slate-500">{p.d}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <SectionHeader eyebrow="Domains" title={lang === 'bn' ? 'ডোমেইন রেজিস্ট্রেশন' : 'Domain registration'} />
          <DomainSearch />
        </div>

        <div className="mt-20">
          <SectionHeader eyebrow="FAQ" title={lang === 'bn' ? 'প্রাইসিং প্রশ্নোত্তর' : 'Pricing questions'} />
          <FaqAccordion limit={5} />
        </div>
      </div>
      <CTASection />
    </div>
  );
}
