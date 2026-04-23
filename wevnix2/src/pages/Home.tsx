import Hero from '../components/Hero';
import TrustedStrip from '../components/TrustedStrip';
import { SectionHeader, ServicesGrid, SolutionsGrid, WhyChooseUs, ProcessSection, PortfolioGrid, TestimonialsSlider, PricingGrid, FaqAccordion, CTASection, TechStrip, IndustriesGrid, NewsletterSection } from '../components/Sections';
import { useApp } from '../context';
import { t, tr } from '../i18n';
import DomainSearch from '../components/DomainSearch';
import Reveal from '../components/Reveal';

export default function Home() {
  const { lang } = useApp();
  return (
    <>
      <Hero />
      <TrustedStrip />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow={lang === 'bn' ? 'সার্ভিস' : 'Services'} title={tr(t.sections.servicesTitle, lang)} sub={tr(t.sections.servicesSub, lang)} />
          <ServicesGrid limit={8} />
          <div className="text-center mt-10">
            <a href="#/services" className="wx-btn-secondary px-5 py-2.5 rounded-lg font-semibold inline-block">
              {lang === 'bn' ? 'সব সার্ভিস দেখুন →' : 'View all services →'}
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50/60 dark:bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow={lang === 'bn' ? 'সলিউশন' : 'Solutions'} title={tr(t.sections.solutionsTitle, lang)} sub={tr(t.sections.solutionsSub, lang)} />
          <SolutionsGrid limit={6} />
          <div className="text-center mt-10">
            <a href="#/solutions" className="wx-btn-secondary px-5 py-2.5 rounded-lg font-semibold inline-block">
              {lang === 'bn' ? 'সব সলিউশন →' : 'Explore all solutions →'}
            </a>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow={lang === 'bn' ? 'কেন আমরা' : 'Why us'} title={tr(t.sections.whyTitle, lang)} sub={tr(t.sections.whySub, lang)} />
          <WhyChooseUs />
        </div>
      </section>

      <section className="py-20 bg-slate-50/60 dark:bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow={lang === 'bn' ? 'প্রসেস' : 'Process'} title={tr(t.sections.processTitle, lang)} sub={tr(t.sections.processSub, lang)} />
          <ProcessSection />
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Portfolio" title={tr(t.sections.portfolioTitle, lang)} sub={tr(t.sections.portfolioSub, lang)} />
          <PortfolioGrid limit={4} />
        </div>
      </section>

      <section className="py-20 bg-slate-50/60 dark:bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow={lang === 'bn' ? 'ডোমেইন' : 'Domains'} title={tr(t.sections.domainTitle, lang)} sub={tr(t.sections.domainSub, lang)} />
          <Reveal><DomainSearch /></Reveal>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Reviews" title={tr(t.sections.testimonialsTitle, lang)} />
          <TestimonialsSlider />
        </div>
      </section>

      <section className="py-20 bg-slate-50/60 dark:bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Pricing" title={tr(t.sections.pricingTitle, lang)} sub={tr(t.sections.pricingSub, lang)} />
          <PricingGrid preview />
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Industries" title={tr(t.industries, lang)} />
          <IndustriesGrid />
          <div className="mt-16">
            <TechStrip />
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50/60 dark:bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="FAQ" title={tr(t.sections.faqTitle, lang)} />
          <FaqAccordion limit={6} />
        </div>
      </section>

      <NewsletterSection />
      <CTASection />
    </>
  );
}
