"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Code2, ArrowRight, CheckCircle2, Globe } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { servicesData } from "@/lib/constants";

const categories = [
  { key: "all", label: "All", labelBn: "সব" },
  { key: "development", label: "Development", labelBn: "ডেভেলপমেন্ট" },
  { key: "design", label: "Design", labelBn: "ডিজাইন" },
  { key: "ai", label: "AI & Automation", labelBn: "AI ও অটোমেশন" },
  { key: "marketing", label: "Marketing", labelBn: "মার্কেটিং" },
  { key: "data", label: "Data & BI", labelBn: "ডাটা ও BI" },
  { key: "infrastructure", label: "Infrastructure", labelBn: "ইনফ্রাস্ট্রাকচার" },
  { key: "support", label: "Support", labelBn: "সাপোর্ট" },
];

const iconMap: Record<string, React.ElementType> = {
  Globe: Globe, Code2: Code2,
};

export default function ServicesPage() {
  const [lang, setLang] = useState<"en" | "bn">("en");
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    const checkLang = () => setLang(document.documentElement.lang as "en" | "bn");
    checkLang();
    const observer = new MutationObserver(checkLang);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    return () => observer.disconnect();
  }, []);

  const filtered = activeCategory === "all" ? servicesData : servicesData.filter((s) => s.category === activeCategory);

  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-surface-950 dark:via-surface-950 dark:to-primary-950/20">
          <div className="container text-center">
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="badge-primary mb-4 inline-block">{lang === "bn" ? "আমাদের সেবাসমূহ" : "Our Services"}</motion.span>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold text-surface-900 dark:text-white mb-6">
              {lang === "bn" ? "আমাদের সেবাসমূহ" : "Our Services"}
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-lg text-surface-600 dark:text-surface-300 max-w-3xl mx-auto">
              {lang === "bn" ? "আপনার ব্যবসায়িক বৃদ্ধিকে শক্তিশালী করতে ব্যাপক সফটওয়্যার এবং ডিজিটাল সলিউশন" : "Comprehensive software and digital solutions to power your business growth"}
            </motion.p>
          </div>
        </section>

        <section className="py-12 bg-white dark:bg-surface-950">
          <div className="container">
            <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    activeCategory === cat.key
                      ? "bg-primary-600 text-white shadow-md shadow-primary-500/20"
                      : "bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-300 hover:bg-surface-200 dark:hover:bg-surface-700"
                  }`}
                >
                  {lang === "bn" ? cat.labelBn : cat.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((service, i) => {
                const Icon = iconMap[service.icon] || Code2;
                return (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="card group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-2">
                      {lang === "bn" ? service.titleBn : service.title}
                    </h3>
                    <p className="text-sm text-surface-600 dark:text-surface-400 leading-relaxed mb-4">
                      {lang === "bn" ? service.descriptionBn : service.description}
                    </p>
                    <span className="text-sm font-medium text-primary-600 dark:text-primary-400 flex items-center gap-1 group-hover:gap-2 transition-all">
                      {lang === "bn" ? "আরও জানুন" : "Learn More"} <ArrowRight className="w-4 h-4" />
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-16 bg-surface-50 dark:bg-surface-900/50">
          <div className="container text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-surface-900 dark:text-white mb-4">
              {lang === "bn" ? "আপনার প্রজেক্ট নিয়ে আলোচনা করুন" : "Let's Discuss Your Project"}
            </h2>
            <p className="text-surface-600 dark:text-surface-400 mb-8">
              {lang === "bn" ? "আমাদের সাথে যোগাযোগ করুন এবং আপনার প্রয়োজন সম্পর্কে কথা বলুন।" : "Contact us and tell us about your requirements."}
            </p>
            <a href="/contact" className="btn-primary">
              {lang === "bn" ? "বিনামূল্যে পরামর্শ নিন" : "Get Free Consultation"} <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
