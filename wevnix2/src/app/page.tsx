"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight, CheckCircle2, Star, MessageCircle,
  Clock, Shield, Zap, Users, TrendingUp, Code2,
  Palette, Smartphone, Globe, Database, Brain,
  ShoppingCart, Search, FileText, ChevronDown,
  ArrowUp, Play, Quote, ExternalLink,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  servicesData, solutionsData, projectsData, testimonialsData,
  pricingPlans, faqsData, techStack, siteConfig,
} from "@/lib/constants";
import { t } from "@/lib/i18n";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
};

const stagger = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 } },
  viewport: { once: true },
};

function AnimatedCounter({ end, suffix = "", prefix = "" }: { end: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let start = 0;
          const duration = 2000;
          const step = end / (duration / 16);
          const timer = setInterval(() => {
            start += step;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return (
    <span ref={ref}>
      {prefix}{count}{suffix}
    </span>
  );
}

export default function HomePage() {
  const [lang, setLang] = useState<"en" | "bn">("en");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const checkLang = () => setLang(document.documentElement.lang as "en" | "bn");
    checkLang();
    const observer = new MutationObserver(checkLang);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonialsData.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const iconMap: Record<string, React.ElementType> = {
    Globe, Code2, Palette, Smartphone, ShoppingCart, Search,
    Database, Brain, FileText, Zap, TrendingUp, Users,
    Shield, Clock, MessageCircle, Quote,
  };

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-surface-950 dark:via-surface-950 dark:to-primary-950/20" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-200/30 dark:bg-primary-800/10 rounded-full blur-3xl animate-float" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent-200/30 dark:bg-accent-800/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "3s" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-100/20 dark:bg-primary-900/5 rounded-full blur-3xl" />
        </div>

        <div className="container relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 dark:bg-primary-900/30 border border-primary-200 dark:border-primary-800 text-primary-700 dark:text-primary-300 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
              {t("hero.badge", lang)}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-surface-900 dark:text-white mb-6 text-balance leading-tight"
          >
            {lang === "bn" ? "আমরা ডিজিটাল সিস্টেম তৈরি করি" : "We Build Digital Systems"}
            <br />
            <span className="gradient-text">
              {lang === "bn" ? "যা বৃদ্ধি চালিত করে" : "That Drive Growth"}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-surface-600 dark:text-surface-300 max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            {lang === "bn"
              ? "ওয়েবসাইট থেকে AI-চালিত সলিউশন পর্যন্ত, Wevnix বাংলাদেশ এবং এর বাইরে ব্যবসা, স্কুল এবং স্টার্টআপের জন্য প্রিমিয়াম সফটওয়্যার সেবা প্রদান করে।"
              : "From websites to AI-powered solutions, Wevnix delivers premium software services for businesses, schools, and startups across Bangladesh and beyond."}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Link href="/contact" className="btn-primary text-base px-8 py-4">
              {t("hero.cta.primary", lang)}
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/projects" className="btn-secondary text-base px-8 py-4">
              {t("hero.cta.secondary", lang)}
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
          >
            {[
              { value: 8, suffix: "+", label: lang === "bn" ? "বছরের অভিজ্ঞতা" : "Years Experience" },
              { value: 50, suffix: "+", label: lang === "bn" ? "প্রজেক্ট সম্পন্ন" : "Projects Completed" },
              { value: 40, suffix: "+", label: lang === "bn" ? "সন্তুষ্ট ক্লায়েন্ট" : "Happy Clients" },
              { value: 24, suffix: "/7", label: lang === "bn" ? "সাপোর্ট" : "Support" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl md:text-3xl font-bold gradient-text">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-surface-500 dark:text-surface-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="py-12 bg-surface-50 dark:bg-surface-900/50">
        <div className="container text-center">
          <p className="text-sm font-medium text-surface-500 dark:text-surface-400 mb-8">{t("home.trusted", lang)}</p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-60 dark:opacity-40">
            {["AIM Construction", "Darul Huda", "AAUB Drone Club", "AAUB DBF", "TechVenture BD"].map((name) => (
              <div key={name} className="text-lg md:text-xl font-bold text-surface-400 dark:text-surface-600 tracking-tight">
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section bg-white dark:bg-surface-950" id="services">
        <div className="container">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="badge-primary mb-4 inline-block">{t("home.services.title", lang)}</span>
            <h2 className="section-title">{lang === "bn" ? "আমাদের সেবাসমূহ" : "Our Services"}</h2>
            <p className="section-subtitle">{lang === "bn" ? "প্রতিটি ব্যবসায়িক প্রয়োজনের জন্য এন্ড-টু-এন্ড সফটওয়্যার সলিউশন" : "End-to-end software solutions for every business need"}</p>
          </motion.div>

          <motion.div variants={stagger} initial="initial" whileInView="whileInView" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesData.slice(0, 9).map((service) => {
              const Icon = iconMap[service.icon] || Code2;
              return (
                <motion.div
                  key={service.id}
                  variants={fadeInUp}
                  whileHover={{ y: -4 }}
                  className="card group cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center mb-4 group-hover:bg-primary-100 dark:group-hover:bg-primary-900/50 transition-colors">
                    <Icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-2">
                    {lang === "bn" ? service.titleBn : service.title}
                  </h3>
                  <p className="text-sm text-surface-600 dark:text-surface-400 leading-relaxed">
                    {lang === "bn" ? service.descriptionBn : service.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div {...fadeInUp} className="text-center mt-12">
            <Link href="/services" className="btn-outline">
              {t("common.viewAll", lang)} <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Solutions Overview */}
      <section className="section bg-surface-50 dark:bg-surface-900/50" id="solutions">
        <div className="container">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="badge-primary mb-4 inline-block">{t("home.solutions.title", lang)}</span>
            <h2 className="section-title">{lang === "bn" ? "ইন্ডাস্ট্রি সলিউশন" : "Industry Solutions"}</h2>
            <p className="section-subtitle">{lang === "bn" ? "আপনার ইন্ডাস্ট্রির জন্য তৈরি সলিউশন" : "Ready-made solutions built for your industry"}</p>
          </motion.div>

          <motion.div variants={stagger} initial="initial" whileInView="whileInView" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutionsData.map((solution) => {
              const Icon = iconMap[solution.icon] || Code2;
              return (
                <motion.div
                  key={solution.id}
                  variants={fadeInUp}
                  whileHover={{ y: -4 }}
                  className="card group cursor-pointer border-l-4 border-l-primary-500"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-1">
                        {lang === "bn" ? solution.titleBn : solution.title}
                      </h3>
                      <p className="text-sm text-surface-600 dark:text-surface-400 leading-relaxed">
                        {lang === "bn" ? solution.descriptionBn : solution.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div {...fadeInUp} className="text-center mt-12">
            <Link href="/solutions" className="btn-outline">
              {t("common.viewAll", lang)} <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section bg-white dark:bg-surface-950">
        <div className="container">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="section-title">{t("home.why.title", lang)}</h2>
          </motion.div>

          <motion.div variants={stagger} initial="initial" whileInView="whileInView" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, titleKey: "home.why.experience.title", descKey: "home.why.experience.desc" },
              { icon: MessageCircle, titleKey: "home.why.support.title", descKey: "home.why.support.desc" },
              { icon: Zap, titleKey: "home.why.delivery.title", descKey: "home.why.delivery.desc" },
              { icon: Users, titleKey: "home.why.pricing.title", descKey: "home.why.pricing.desc" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div key={i} variants={fadeInUp} className="text-center">
                  <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary-500/20">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-2">{t(item.titleKey, lang)}</h3>
                  <p className="text-sm text-surface-600 dark:text-surface-400">{t(item.descKey, lang)}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section bg-surface-50 dark:bg-surface-900/50">
        <div className="container">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="badge-primary mb-4 inline-block">{t("home.process.title", lang)}</span>
            <h2 className="section-title">{lang === "bn" ? "আমরা কিভাবে কাজ করি" : "How We Work"}</h2>
            <p className="section-subtitle">{lang === "bn" ? "প্রজেক্ট সাফল্যের জন্য প্রমাণিত ৪-ধাপের প্রক্রিয়া" : "A proven 4-step process for project success"}</p>
          </motion.div>

          <motion.div variants={stagger} initial="initial" whileInView="whileInView" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", titleKey: "home.process.discovery.title", descKey: "home.process.discovery.desc", icon: Search },
              { step: "02", titleKey: "home.process.planning.title", descKey: "home.process.planning.desc", icon: FileText },
              { step: "03", titleKey: "home.process.execution.title", descKey: "home.process.execution.desc", icon: Code2 },
              { step: "04", titleKey: "home.process.support.title", descKey: "home.process.support.desc", icon: Shield },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div key={i} variants={fadeInUp} className="relative">
                  {i < 3 && (
                    <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-primary-300 to-transparent dark:from-primary-700" />
                  )}
                  <div className="text-center">
                    <div className="text-5xl font-black text-primary-100 dark:text-primary-900/50 mb-4">{item.step}</div>
                    <div className="w-14 h-14 rounded-xl bg-white dark:bg-surface-800 shadow-lg flex items-center justify-center mx-auto mb-4 -mt-10 relative z-10">
                      <Icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-2">{t(item.titleKey, lang)}</h3>
                    <p className="text-sm text-surface-600 dark:text-surface-400">{t(item.descKey, lang)}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="section bg-white dark:bg-surface-950">
        <div className="container">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="badge-primary mb-4 inline-block">{t("home.portfolio.title", lang)}</span>
            <h2 className="section-title">{lang === "bn" ? "আমাদের কাজ" : "Our Work"}</h2>
            <p className="section-subtitle">{lang === "bn" ? "বাস্তব ব্যবসার জন্য বাস্তব ফলাফল" : "Real results for real businesses"}</p>
          </motion.div>

          <motion.div variants={stagger} initial="initial" whileInView="whileInView" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projectsData.map((project) => (
              <motion.div key={project.id} variants={fadeInUp} className="card group">
                <div className="aspect-video bg-gradient-to-br from-primary-100 to-accent-100 dark:from-primary-900/30 dark:to-accent-900/30 rounded-xl mb-6 flex items-center justify-center overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-600/10 to-accent-600/10" />
                  <div className="relative z-10 text-center">
                    <Globe className="w-12 h-12 text-primary-600 dark:text-primary-400 mx-auto mb-2" />
                    <span className="text-sm font-medium text-primary-700 dark:text-primary-300">{project.category}</span>
                  </div>
                  <div className="absolute inset-0 bg-primary-600/0 group-hover:bg-primary-600/80 transition-all duration-300 flex items-center justify-center">
                    <ExternalLink className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-surface-900 dark:text-white mb-2">
                  {lang === "bn" ? project.titleBn : project.title}
                </h3>
                <p className="text-sm text-surface-600 dark:text-surface-400 mb-4">
                  {lang === "bn" ? project.descriptionBn : project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="text-xs px-2 py-1 rounded-md bg-surface-100 dark:bg-surface-700 text-surface-600 dark:text-surface-300">
                      {tech}
                    </span>
                  ))}
                </div>
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">
                  {lang === "bn" ? "লাইভ দেখুন" : "View Live"} <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>
            ))}
          </motion.div>

          <motion.div {...fadeInUp} className="text-center mt-12">
            <Link href="/projects" className="btn-outline">
              {t("common.viewAll", lang)} <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section bg-surface-50 dark:bg-surface-900/50">
        <div className="container">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="section-title">{t("home.testimonials.title", lang)}</h2>
          </motion.div>

          <motion.div
            key={currentTestimonial}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto"
          >
            <div className="card text-center">
              <Quote className="w-10 h-10 text-primary-200 dark:text-primary-800 mx-auto mb-4" />
              <p className="text-lg text-surface-700 dark:text-surface-200 mb-6 leading-relaxed italic">
                "{lang === "bn" ? testimonialsData[currentTestimonial].contentBn : testimonialsData[currentTestimonial].content}"
              </p>
              <div className="flex items-center justify-center gap-1 mb-4">
                {Array.from({ length: testimonialsData[currentTestimonial].rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <div className="font-semibold text-surface-900 dark:text-white">
                {lang === "bn" ? testimonialsData[currentTestimonial].nameBn : testimonialsData[currentTestimonial].name}
              </div>
              <div className="text-sm text-surface-500 dark:text-surface-400">
                {lang === "bn" ? testimonialsData[currentTestimonial].roleBn : testimonialsData[currentTestimonial].role}
                , {lang === "bn" ? testimonialsData[currentTestimonial].companyBn : testimonialsData[currentTestimonial].company}
              </div>
            </div>
          </motion.div>

          <div className="flex items-center justify-center gap-2 mt-8">
            {testimonialsData.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentTestimonial(i)}
                className={`w-3 h-3 rounded-full transition-all ${
                  i === currentTestimonial ? "bg-primary-600 w-8" : "bg-surface-300 dark:bg-surface-600 hover:bg-primary-400"
                }`}
                aria-label={`View testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="section bg-white dark:bg-surface-950">
        <div className="container">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="badge-primary mb-4 inline-block">{t("home.pricing.title", lang)}</span>
            <h2 className="section-title">{lang === "bn" ? "সহজ, স্বচ্ছ মূল্য" : "Simple, Transparent Pricing"}</h2>
            <p className="section-subtitle">{lang === "bn" ? "আপনার প্রয়োজনের প্ল্যান বেছে নিন" : "Choose the plan that fits your needs"}</p>
          </motion.div>

          <motion.div variants={stagger} initial="initial" whileInView="whileInView" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan) => (
              <motion.div
                key={plan.id}
                variants={fadeInUp}
                whileHover={{ y: -8 }}
                className={`card relative ${plan.isPopular ? "border-primary-500 shadow-xl shadow-primary-500/10 ring-2 ring-primary-500/20" : ""}`}
              >
                {plan.isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary-600 text-white text-xs font-semibold">
                    {lang === "bn" ? "সবচেয়ে জনপ্রিয়" : "Most Popular"}
                  </div>
                )}
                <h3 className="text-xl font-bold text-surface-900 dark:text-white mb-2">
                  {lang === "bn" ? plan.nameBn : plan.name}
                </h3>
                <div className="mb-4">
                  <span className="text-4xl font-black text-surface-900 dark:text-white">৳{plan.priceBdt.toLocaleString()}</span>
                  {plan.period !== "one-time" && (
                    <span className="text-surface-500 dark:text-surface-400 text-sm">/{plan.period}</span>
                  )}
                </div>
                <p className="text-sm text-surface-600 dark:text-surface-400 mb-6">
                  {lang === "bn" ? plan.descriptionBn : plan.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, fi) => (
                    <li key={fi} className="flex items-start gap-2 text-sm text-surface-700 dark:text-surface-300">
                      <CheckCircle2 className="w-4 h-4 text-primary-500 shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`w-full text-center ${plan.isPopular ? "btn-primary" : "btn-secondary"}`}
                >
                  {lang === "bn" ? "শুরু করুন" : "Get Started"}
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <motion.div {...fadeInUp} className="text-center mt-10">
            <p className="text-sm text-surface-500 dark:text-surface-400 mb-4">{t("common.noHiddenCharges", lang)}</p>
            <p className="text-sm text-surface-500 dark:text-surface-400">{t("common.payments", lang)}</p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="section bg-surface-50 dark:bg-surface-900/50">
        <div className="container">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="section-title">{t("faq.title", lang)}</h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqsData.slice(0, 5).map((faq) => (
              <motion.div key={faq.id} {...fadeInUp}>
                <button
                  onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                  className="w-full text-left card flex items-center justify-between gap-4"
                >
                  <span className="font-medium text-surface-900 dark:text-white">
                    {lang === "bn" ? faq.questionBn : faq.question}
                  </span>
                  <ChevronDown className={`w-5 h-5 text-surface-400 shrink-0 transition-transform ${openFaq === faq.id ? "rotate-180" : ""}`} />
                </button>
                {openFaq === faq.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="px-6 pb-4 text-sm text-surface-600 dark:text-surface-400 leading-relaxed"
                  >
                    {lang === "bn" ? faq.answerBn : faq.answer}
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeInUp} className="text-center mt-12">
            <Link href="/faq" className="btn-outline">
              {lang === "bn" ? "সব প্রশ্ন দেখুন" : "View All FAQs"} <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Technologies */}
      <section className="section bg-white dark:bg-surface-950">
        <div className="container">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="section-title">{lang === "bn" ? "প্রযুক্তি যা আমরা ব্যবহার করি" : "Technologies We Use"}</h2>
          </motion.div>
          <motion.div variants={stagger} initial="initial" whileInView="whileInView" viewport={{ once: true }} className="flex flex-wrap items-center justify-center gap-3">
            {techStack.map((tech) => (
              <motion.span
                key={tech}
                variants={fadeInUp}
                className="px-4 py-2 rounded-xl bg-surface-50 dark:bg-surface-800 border border-surface-100 dark:border-surface-700 text-sm font-medium text-surface-700 dark:text-surface-300 hover:border-primary-300 dark:hover:border-primary-700 hover:text-primary-600 dark:hover:text-primary-400 transition-colors cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section gradient-bg relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        </div>
        <div className="container relative z-10 text-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              {t("home.cta.title", lang)}
            </h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
              {t("home.cta.subtitle", lang)}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact" className="px-8 py-4 bg-white text-primary-700 rounded-xl font-semibold hover:bg-white/90 transition-all hover:shadow-lg hover:shadow-black/20 active:scale-[0.98] text-base">
                {lang === "bn" ? "বিনামূল্যে পরামর্শ নিন" : "Get Free Consultation"}
                <ArrowRight className="w-5 h-5 inline ml-2" />
              </Link>
              <a
                href="https://wa.me/8801791453443"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-white/10 text-white rounded-xl font-semibold hover:bg-white/20 transition-all border border-white/20 text-base"
              >
                <MessageCircle className="w-5 h-5 inline mr-2" />
                {lang === "bn" ? "হোয়াটসঅ্যাপে মেসেজ করুন" : "Message on WhatsApp"}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/8801791453443"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 hover:bg-green-600 hover:scale-110 transition-all animate-float"
        aria-label="WhatsApp"
      >
        <MessageCircle className="w-7 h-7 text-white" />
      </a>

      {/* Scroll to Top */}
      <ScrollToTop />
    </>
  );
}

function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 left-6 z-50 w-12 h-12 bg-surface-900 dark:bg-white text-white dark:text-surface-900 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all animate-slide-up"
      aria-label="Scroll to top"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}
