import { useApp } from '../context';
import { CTASection, SectionHeader, SolutionsGrid, IndustriesGrid } from '../components/Sections';

export default function Solutions() {
  const { lang } = useApp();
  return (
    <div className="pt-28 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={lang === 'bn' ? 'সলিউশন' : 'Solutions'}
          title={lang === 'bn' ? 'রেডি প্ল্যাটফর্ম, দ্রুত ডিপ্লয়' : 'Production-ready platforms, deployed fast'}
          sub={lang === 'bn' ? 'স্কুল, মাদ্রাসা, কলেজ, ই-কমার্স এবং বিজনেসের জন্য কাস্টমাইজযোগ্য সলিউশন।' : 'Customizable platforms for schools, madrasas, colleges, e-commerce, and businesses.'}
        />
        <SolutionsGrid />
        <div className="mt-20">
          <SectionHeader eyebrow="Industries" title={lang === 'bn' ? 'যেসব ইন্ডাস্ট্রিতে কাজ করি' : 'Industries we serve'} />
          <IndustriesGrid />
        </div>
      </div>
      <CTASection />
    </div>
  );
}
