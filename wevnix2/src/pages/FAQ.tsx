import { useApp } from '../context';
import { CTASection, FaqAccordion, SectionHeader } from '../components/Sections';

export default function FAQPage() {
  const { lang } = useApp();
  return (
    <div className="pt-28 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="FAQ"
          title={lang === 'bn' ? 'প্রায়শই জিজ্ঞাসিত প্রশ্ন' : 'Frequently asked questions'}
          sub={lang === 'bn' ? 'উত্তর খুঁজে পাচ্ছেন না? আমাদের সাথে যোগাযোগ করুন।' : "Can't find what you need? Reach out — we usually reply within hours."}
        />
        <FaqAccordion />
      </div>
      <CTASection />
    </div>
  );
}
